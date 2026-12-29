"use client";

import { useSyncExternalStore } from "react";
import type { Variants } from "framer-motion";

// Shared motion tokens & GPU-only choreography constants
// Strictly follows MOTION_SPEC.md ("Modern Spice & Cast-Iron Cookbook Kitchen")

export const EASE = [0.22, 1, 0.36, 1] as const;

export const ENTRANCE = {
  duration: 0.28,
  ease: EASE,
} as const;

export const EXIT = {
  duration: 0.22,
  ease: EASE,
} as const;

export const MICRO = {
  duration: 0.18,
  ease: EASE,
} as const;

export const INSTANT = {
  duration: 0.001,
} as const;

export const SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

export const PRESS = {
  type: "spring" as const,
  stiffness: 500,
  damping: 25,
  mass: 0.5,
};

export const BACKDROP_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE } },
};

export const MODAL_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: ENTRANCE,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: EXIT,
  },
};

export const DRAWER_TOP_VARIANTS: Variants = {
  hidden: { opacity: 0, y: -6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: MICRO,
  },
};

export const SHEET_BOTTOM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: ENTRANCE,
  },
  exit: {
    opacity: 0,
    y: 28,
    transition: EXIT,
  },
};

// GPU-only disclosure (opacity + transform + clip-path, never height)
// Negative inset on visible prevents clipping focus-visible rings (2px outline + 2px offset).
export const DISCLOSURE_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
    clipPath: "inset(0% 0% 100% 0%)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(-6% -4% -6% -4%)",
    transition: ENTRANCE,
  },
  exit: {
    opacity: 0,
    y: -6,
    clipPath: "inset(0% 0% 100% 0%)",
    transition: EXIT,
  },
};

export const REDUCED_FADE_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: INSTANT },
  exit: { opacity: 0, transition: INSTANT },
};

export function getVariants(variants: Variants, reduced: boolean): Variants {
  return reduced ? REDUCED_FADE_VARIANTS : variants;
}

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMediaQuery(query: string, callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia(query);
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
  }
  mql.addListener(callback);
  return () => mql.removeListener(callback);
}

function subscribeFinePointer(callback: () => void): () => void {
  return subscribeMediaQuery(FINE_POINTER_QUERY, callback);
}

function getFinePointerSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFalseSnapshot(): boolean {
  return false;
}

/**
 * SSR-safe hook returning true only on devices with hover + fine pointer.
 * Returns false on SSR & initial hydration to prevent React 19 hydration mismatches.
 */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFalseSnapshot
  );
}

function subscribeReducedMotion(callback: () => void): () => void {
  return subscribeMediaQuery(REDUCED_MOTION_QUERY, callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * SSR-safe hook reading `(prefers-reduced-motion: reduce)`.
 * Returns false on SSR & initial hydration so tree branching never mismatches.
 */
export function useSafeReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getFalseSnapshot
  );
}
