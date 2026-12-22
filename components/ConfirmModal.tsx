"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "@phosphor-icons/react";
import { BACKDROP_VARIANTS, MODAL_VARIANTS } from "@/lib/motion";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-[#14110F]/65 backdrop-blur-xs z-[180] flex items-center justify-center p-4"
          onClick={onCancel}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            variants={MODAL_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--color-card)] rounded-2xl shadow-2xl border border-[var(--color-border)] p-6 max-w-md w-full space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                  {title}
                </h3>
                <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{message}</p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Close"
                className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] transition-colors shrink-0"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="btn-b4-ghost flex-1 min-h-[44px] text-sm"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="btn-b4 flex-1 min-h-[44px] text-sm"
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
