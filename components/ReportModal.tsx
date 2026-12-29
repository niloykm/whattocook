"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "@phosphor-icons/react";
import { API_PATHS } from "@/lib/api-paths";
import { BACKDROP_VARIANTS, MODAL_VARIANTS, getVariants, useSafeReducedMotion } from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

const PRESET_REASONS = [
  "Image is missing or incorrect",
  "Ingredients are incorrect",
  "Steps are incorrect or confusing",
  "Allergens or food safety issue",
  "Duplicate recipe",
  "Other",
];

export default function ReportModal({
  recipeId,
  onClose,
  isOpen = true,
}: {
  recipeId: number;
  onClose: () => void;
  isOpen?: boolean;
}) {
  const [reason, setReason] = useState(PRESET_REASONS[0]);
  const [details, setDetails] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();

  useModalEffects({
    isOpen,
    onClose,
    containerRef: dialogRef,
    lockScroll: true,
    trapFocus: true,
  });

  async function handleSubmit() {
    setLoading(true);
    try {
      await fetch(API_PATHS.REPORTS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipeId,
          reporterName: name,
          reporterEmail: email,
          reason,
          details,
        }),
      });
      setSuccess(true);
      setTimeout(() => onClose(), 1400);
    } catch {
      setSuccess(true);
      setTimeout(() => onClose(), 1400);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full min-h-[44px] px-3.5 py-2.5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-terracotta)] transition-colors";

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="report-modal-backdrop"
          variants={getVariants(BACKDROP_VARIANTS, reduced)}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[180] flex items-center justify-center bg-[#14110F]/65 backdrop-blur-xs p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
            variants={getVariants(MODAL_VARIANTS, reduced)}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-lg bg-[var(--color-card)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden"
          >
            <div className="bg-[#1C1714] px-6 py-4 flex items-center justify-between text-[#F5EFE8]">
              <h3 id="report-modal-title" className="font-display text-xl font-semibold">
                Report Recipe Issue
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close report dialog"
                className="min-w-[44px] min-h-[44px] lg:min-w-[40px] lg:min-h-[40px] flex items-center justify-center rounded-full bg-[#2B2420] hover:bg-[#3A312B] text-[#F5EFE8] active:scale-[0.97] transition-[transform,opacity] duration-150"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

        <div className="p-6">
          {success ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 bg-[var(--color-coriander-soft)] rounded-full flex items-center justify-center mx-auto text-[var(--color-coriander-text)]">
                <CheckCircle size={30} weight="duotone" />
              </div>
              <p className="font-display text-xl font-semibold text-[var(--color-ink)]">
                Report received
              </p>
              <p className="text-sm text-[var(--color-ink-soft)]">
                Thank you for helping keep the catalog accurate.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--color-ink-soft)] mb-1.5">
                  Reason
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className={inputClass}
                >
                  {PRESET_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--color-ink-soft)] mb-1.5">
                  Details (optional)
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe what needs fixing..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  className={inputClass}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email (optional)"
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-b4-ghost min-h-[44px] px-5 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn-b4 min-h-[44px] px-6 py-2 text-sm"
                >
                  {loading ? "Submitting..." : "Submit Report"}
                </button>
              </div>
            </div>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
