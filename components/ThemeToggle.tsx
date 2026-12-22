"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className={`min-w-[44px] min-h-[44px] rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] ${className}`}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        isDark
          ? t("Switch to light theme", "হালকা থিমে যান")
          : t("Switch to dark theme", "ডার্ক থিমে যান")
      }
      aria-pressed={isDark}
      className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] hover:border-[var(--color-border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ${className}`}
    >
      {isDark ? (
        <Sun size={18} weight="duotone" className="text-[var(--color-turmeric)]" />
      ) : (
        <Moon size={18} weight="duotone" className="text-[var(--color-ink-soft)]" />
      )}
    </button>
  );
}
