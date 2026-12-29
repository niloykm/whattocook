"use client";

import { useEffect, type RefObject } from "react";

let lockCount = 0;
let originalOverflow = "";
let originalPaddingRight = "";

/**
 * Reference-counted body scroll lock for modals and drawers.
 * Compensates scrollbar width via paddingRight only when needed to avoid
 * horizontal layout shift on desktop (>= 1024px), and restores original
 * body styles only when the final lock is released.
 */
export function acquireScrollLock(): () => void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return () => {};
  }

  if (lockCount === 0) {
    const body = document.body;
    originalOverflow = body.style.overflow;
    originalPaddingRight = body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      const computedPaddingRight =
        parseFloat(window.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`;
    }

    body.style.overflow = "hidden";
  }

  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0 && typeof document !== "undefined") {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    }
  };
}

const activeModalStack: symbol[] = [];

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
}

/**
 * Unified modal/drawer hygiene hook:
 * - Reference-counted scroll lock (when `lockScroll` is true)
 * - Stacked Escape key handling (only top-most modal closes)
 * - Initial focus into dialog, Tab focus trap (when `trapFocus` is true),
 *   and focus restoration to trigger element on close.
 */
export function useModalEffects({
  isOpen,
  onClose,
  containerRef,
  lockScroll = true,
  trapFocus = true,
  initialFocusRef,
}: {
  isOpen: boolean;
  onClose?: () => void;
  containerRef?: RefObject<HTMLElement | null>;
  lockScroll?: boolean;
  trapFocus?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
}) {
  useEffect(() => {
    if (!isOpen) return;

    const modalId = Symbol("modal");
    activeModalStack.push(modalId);

    const releaseScroll = lockScroll ? acquireScrollLock() : () => {};
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const rafId = window.requestAnimationFrame(() => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus({ preventScroll: true });
        return;
      }
      const container = containerRef?.current;
      if (!container) return;
      if (container.contains(document.activeElement)) return;

      const autoFocused = container.querySelector<HTMLElement>("[autofocus]");
      if (autoFocused) {
        autoFocused.focus({ preventScroll: true });
        return;
      }

      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        container.focus({ preventScroll: true });
      }
    });

    const onKeyDown = (e: KeyboardEvent) => {
      const isTopMost = activeModalStack[activeModalStack.length - 1] === modalId;
      if (!isTopMost) return;

      if (e.key === "Escape" && onClose) {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === "Tab" && trapFocus && containerRef?.current) {
        const container = containerRef.current;
        const focusables = getFocusableElements(container);
        if (focusables.length === 0) {
          e.preventDefault();
          container.focus({ preventScroll: true });
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !container.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !container.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", onKeyDown, true);
      const idx = activeModalStack.lastIndexOf(modalId);
      if (idx !== -1) activeModalStack.splice(idx, 1);
      releaseScroll();

      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose, containerRef, lockScroll, trapFocus, initialFocusRef]);
}
