"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, WarningCircle, CheckCircle, Info } from "@phosphor-icons/react";
import { BACKDROP_VARIANTS, MODAL_VARIANTS, getVariants, useSafeReducedMotion } from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: "success" | "error" | "info";
}

export default function AlertModal({
  isOpen,
  onClose,
  title,
  message,
  type = "info",
}: AlertModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();

  useModalEffects({
    isOpen,
    onClose,
    containerRef: dialogRef,
    lockScroll: true,
    trapFocus: true,
  });

  const iconNode =
    type === "success" ? (
      <CheckCircle size={36} weight="duotone" className="text-[var(--color-coriander-text)]" />
    ) : type === "error" ? (
      <WarningCircle size={36} weight="duotone" className="text-[var(--color-terracotta-text)]" />
    ) : (
      <Info size={36} weight="duotone" className="text-[var(--color-turmeric-text)]" />
    );

  const badgeBg =
    type === "success"
      ? "bg-[var(--color-coriander-soft)]"
      : type === "error"
      ? "bg-[var(--color-terracotta-soft)]"
      : "bg-[var(--color-turmeric-soft)]";

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="alert-modal-backdrop"
          variants={getVariants(BACKDROP_VARIANTS, reduced)}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-[#14110F]/65 backdrop-blur-xs z-[180] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="alert-modal-title"
            variants={getVariants(MODAL_VARIANTS, reduced)}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[var(--color-card)] rounded-2xl shadow-2xl border border-[var(--color-border)] p-7 max-w-md w-full text-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 min-w-[44px] min-h-[44px] lg:min-w-[40px] lg:min-h-[40px] flex items-center justify-center text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] rounded-full hover:bg-[var(--color-surface-subtle)] active:scale-[0.97] transition-[transform,opacity] duration-150"
            >
              <X size={18} weight="bold" />
            </button>

            <div className={`w-16 h-16 rounded-full ${badgeBg} flex items-center justify-center mx-auto mb-4`}>
              {iconNode}
            </div>
            <h3
              id="alert-modal-title"
              className="font-display text-xl font-semibold text-[var(--color-ink)] mb-1.5"
            >
              {title}
            </h3>
            <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed mb-6">{message}</p>

            <button
              type="button"
              onClick={onClose}
              className="btn-b4 w-full min-h-[44px] px-5 py-2.5 text-sm"
            >
              Okay
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
