"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkle, Clock, CookingPot, Heart, Flame } from "@phosphor-icons/react";
import { DecisionMode } from "@/types/culinary";
import { SPRING, INSTANT, useSafeReducedMotion } from "@/lib/motion";

interface ModeSwitcherProps {
  currentMode: DecisionMode;
  onSelectMode: (mode: DecisionMode) => void;
}

export default function ModeSwitcher({ currentMode, onSelectMode }: ModeSwitcherProps) {
  const reduced = useSafeReducedMotion();

const MODE_OPTIONS: {
  id: DecisionMode;
  label_en: string;
  Icon: React.ElementType;
}[] = [
  { id: "pantry-match", label_en: "Pantry Match", Icon: Sparkle },
  { id: "quick-20", label_en: "Under 20m", Icon: Clock },
  { id: "one-pot", label_en: "One-Pot", Icon: CookingPot },
  { id: "comfort-desi", label_en: "Desi Classics", Icon: Heart },
  { id: "high-protein", label_en: "High Protein", Icon: Flame },
];

  return (
    <div
      role="tablist"
      aria-label={"Meal discovery modes"}
      className="w-full p-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] flex items-center gap-1 overflow-x-auto scrollbar-hidden"
    >
      {MODE_OPTIONS.map(({ id, label_en, Icon }) => {
        const active = currentMode === id;
        const label = label_en;

        return (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onSelectMode(id)}
            className={`relative shrink-0 sm:flex-1 min-h-[44px] lg:min-h-[42px] px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium flex items-center justify-center gap-1.5 active:scale-[0.97] transition-[transform,opacity] duration-150 ${
              active
                ? "text-[var(--color-terracotta-text)] font-semibold"
                : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="active-decision-mode"
                transition={reduced ? INSTANT : SPRING}
                className="absolute inset-0 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] shadow-xs"
                aria-hidden="true"
              />
            )}
            <Icon
              size={15}
              weight={active ? "duotone" : "regular"}
              className="relative z-10 shrink-0"
              aria-hidden="true"
            />
            <span className="relative z-10 whitespace-nowrap">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
