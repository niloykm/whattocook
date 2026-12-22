"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe } from "@phosphor-icons/react";
import { useLanguage } from "./LanguageProvider";
import { SPRING } from "@/lib/motion";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <>
      {/* Ultra-compact single-pill toggle on narrow phones (<480px) to prevent 320px overflow */}
      <button
        type="button"
        onClick={() => setLocale(locale === "en" ? "bn" : "en")}
        aria-label={locale === "en" ? "Switch language to Bangla" : "Switch language to English"}
        className={`sm:hidden min-w-[44px] min-h-[40px] px-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-xs font-semibold text-[var(--color-terracotta-text)] active:scale-[0.97] transition-transform ${
          locale === "bn" ? "font-bangla" : ""
        } ${className}`}
      >
        {locale === "en" ? "বাং" : "EN"}
      </button>

      {/* Full dual pill on sm+ screens */}
      <div
        className={`hidden sm:inline-flex items-center p-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] ${className}`}
        role="group"
        aria-label="Language Selector"
      >
        <Globe
          size={15}
          weight="duotone"
          className="text-[var(--color-ink-muted)] ml-1.5 mr-1 shrink-0"
          aria-hidden="true"
        />
        {(
          [
            { id: "en", label: "EN", extra: "" },
            { id: "bn", label: "বাংলা", extra: "font-bangla" },
          ] as const
        ).map((opt) => {
          const active = locale === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLocale(opt.id)}
              aria-pressed={active}
              className={`relative min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-150 ${opt.extra} ${
                active
                  ? "text-[var(--color-terracotta-text)]"
                  : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="wtc-lang-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] shadow-xs"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
