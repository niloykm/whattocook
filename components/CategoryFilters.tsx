"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "@phosphor-icons/react";
import { toBengaliNumber } from "./LanguageProvider";
import { SPRING } from "@/lib/motion";

type CategoryStats = {
  name: string;
  count: number;
  type: "category" | "foodCategory";
};

type CategoryFiltersProps = {
  locale: "en" | "bn";
  categoryStats: CategoryStats[];
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  totalCount?: number;
  showChipCounts?: boolean;
  redirectToAllRecipes?: boolean;
  clearFilters?: () => void;
};

export default function CategoryFilters({
  locale,
  categoryStats,
  selectedCategory,
  setSelectedCategory,
  totalCount,
  showChipCounts = true,
  redirectToAllRecipes = false,
  clearFilters,
}: CategoryFiltersProps) {
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  useEffect(() => {
    const key = selectedCategory || "all";
    buttonRefs.current[key]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [selectedCategory]);

  const handleClick = (catName: string | null, type?: string) => {
    if (redirectToAllRecipes) {
      if (!catName || selectedCategory === catName) {
        window.location.href = "/recipes";
      } else {
        const param = type === "foodCategory" ? "foodCategory" : "category";
        window.location.href = `/recipes?${param}=${encodeURIComponent(catName)}`;
      }
      return;
    }
    setSelectedCategory(selectedCategory === catName ? null : catName);
  };

  return (
    <div className="w-full flex items-center gap-1.5 overflow-x-auto scrollbar-hidden py-1">
      <button
        ref={(el) => {
          buttonRefs.current["all"] = el;
        }}
        type="button"
        aria-pressed={selectedCategory === null}
        onClick={() => handleClick(null)}
        className={`relative shrink-0 inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
          selectedCategory === null
            ? "border-[var(--color-terracotta)] text-[var(--color-terracotta-text)] font-semibold"
            : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink-soft)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
        }`}
      >
        {selectedCategory === null && (
          <motion.span
            layoutId="active-category-tab"
            transition={SPRING}
            className="absolute inset-0 rounded-full bg-[var(--color-terracotta-soft)]"
            aria-hidden="true"
          />
        )}
        <span className="relative z-10">{locale === "en" ? "All" : "সব"}</span>
        {showChipCounts && totalCount !== undefined && (
          <span className="relative z-10 font-mono text-[10px] font-semibold text-[var(--color-ink-muted)] tabular-nums">
            {locale === "bn" ? toBengaliNumber(totalCount) : totalCount}
          </span>
        )}
      </button>

      {categoryStats.map((cat) => {
        const active = selectedCategory === cat.name;
        return (
          <button
            key={cat.name}
            ref={(el) => {
              buttonRefs.current[cat.name] = el;
            }}
            type="button"
            aria-pressed={active}
            onClick={() => handleClick(cat.name, cat.type)}
            className={`relative shrink-0 inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
              active
                ? "border-[var(--color-terracotta)] text-[var(--color-terracotta-text)] font-semibold"
                : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink-soft)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="active-category-tab"
                transition={SPRING}
                className="absolute inset-0 rounded-full bg-[var(--color-terracotta-soft)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{cat.name}</span>
            {showChipCounts && (
              <span
                className={`relative z-10 font-mono text-[10px] font-semibold tabular-nums ${
                  active ? "text-[var(--color-terracotta-text)]" : "text-[var(--color-ink-muted)]"
                }`}
              >
                {locale === "bn" ? toBengaliNumber(cat.count) : cat.count}
              </span>
            )}
          </button>
        );
      })}

      {clearFilters && selectedCategory && (
        <button
          type="button"
          onClick={clearFilters}
          className="shrink-0 inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-full text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] transition-colors"
        >
          <X size={12} weight="bold" />
          <span>{locale === "en" ? "Clear" : "মুছুন"}</span>
        </button>
      )}
    </div>
  );
}
