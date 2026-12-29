"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Plus,
  X,
  ArrowCounterClockwise,
  MagnifyingGlass,
  CaretDown,
  CaretUp,
} from "@phosphor-icons/react";
import { FEATURED_PANTRY_CATEGORIES } from "@/data/recipes";
import IngredientImage from "./IngredientImage";
import {
  SPRING,
  MICRO,
  INSTANT,
  PRESS,
  useSafeReducedMotion,
} from "@/lib/motion";

interface PantryFilterProps {
  selectedPantry: string[];
  onToggleIngredient: (ingredient: string) => void;
  onClearPantry: () => void;
  matchCount?: number;
}

export default function PantryFilter({
  selectedPantry,
  onToggleIngredient,
  onClearPantry,
  matchCount,
}: PantryFilterProps) {
  const [customInput, setCustomInput] = useState("");
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});
  const reduced = useSafeReducedMotion();

  const toggleCategoryCollapse = (category: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    onToggleIngredient(trimmed);
    setCustomInput("");
  };

  const isSelected = (id: string, name_en: string) => {
    const lowerSelected = selectedPantry.map((s) => s.toLowerCase());
    return (
      lowerSelected.includes(id.toLowerCase()) ||
      lowerSelected.includes(name_en.toLowerCase())
    );
  };

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-5">
      {/* Header and Live Count Pill */}
      <div className="flex items-start justify-between gap-2 pb-4 border-b border-[var(--color-border)]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-coriander)]" />
            <h2 className="font-display text-base font-semibold text-[var(--color-ink)]">
              Your Pantry
            </h2>
            {selectedPantry.length > 0 && (
              <span className="px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] tabular-nums">
                {selectedPantry.length}
              </span>
            )}
          </div>
          <p className="text-xs text-[var(--color-ink-soft)] leading-relaxed">
            Select ingredients to rank matching recipes live.
          </p>
        </div>

        {selectedPantry.length > 0 && (
          <button
            type="button"
            onClick={onClearPantry}
            className="inline-flex items-center gap-1 min-h-[44px] lg:min-h-[34px] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] rounded-full active:scale-[0.97] transition-[transform,opacity] duration-150 shrink-0"
            title="Reset selected ingredients"
          >
            <ArrowCounterClockwise size={13} weight="bold" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Live Match Counter + Selected Chips */}
      <AnimatePresence initial={false} mode="wait">
        {selectedPantry.length > 0 && (
          <motion.div
            key="pantry-selected-summary"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={reduced ? INSTANT : MICRO}
            className="py-3 border-b border-[var(--color-border)] space-y-2.5"
          >
            {matchCount !== undefined && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-coriander-soft)] text-[var(--color-coriander-text)] text-xs font-mono font-semibold tabular-nums">
                <Check size={12} weight="bold" />
                <span>{`${matchCount} recipes ranked`}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 flex-wrap">
              {selectedPantry.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onToggleIngredient(item)}
                  className="relative before:absolute before:-inset-x-1 before:-inset-y-2 lg:before:hidden inline-flex items-center gap-1.5 min-h-[30px] pl-1 pr-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--color-ink)] text-[var(--color-surface)] hover:opacity-90 active:scale-[0.97] transition-[transform,opacity] duration-150"
                >
                  <IngredientImage name={item} size="xs" className="rounded-full border-transparent" />
                  <span>{item}</span>
                  <X size={11} weight="bold" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categorized Ingredient Photo Chips */}
      <div className="space-y-4 pt-4">
        {FEATURED_PANTRY_CATEGORIES.map((catGroup) => {
          const isCollapsed = collapsedCategories[catGroup.category];
          const selectedInCat = catGroup.items.filter((item) =>
            isSelected(item.id, item.name_en)
          ).length;

          return (
            <div key={catGroup.category} className="space-y-2">
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() => toggleCategoryCollapse(catGroup.category)}
                className="w-full min-h-[44px] lg:min-h-[34px] flex items-center justify-between text-left group active:scale-[0.99] transition-transform duration-150"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors">
                    {catGroup.category}
                  </span>
                  {selectedInCat > 0 && (
                    <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-semibold tabular-nums">
                      {selectedInCat}
                    </span>
                  )}
                </div>
                <span className="text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)]">
                  {isCollapsed ? (
                    <CaretDown size={14} weight="bold" />
                  ) : (
                    <CaretUp size={14} weight="bold" />
                  )}
                </span>
              </button>

              {!isCollapsed && (
                <div className="flex flex-wrap gap-1.5">
                  {catGroup.items.map((item) => {
                    const active = isSelected(item.id, item.name_en);

                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        whileTap={reduced ? undefined : { scale: 0.96, transition: PRESS }}
                        onClick={() => onToggleIngredient(item.id)}
                        className={`relative before:absolute before:-inset-x-1 before:-inset-y-1 lg:before:hidden inline-flex items-center gap-1.5 min-h-[38px] pl-1.5 pr-3 py-1 rounded-full text-xs font-medium border transition-[transform,opacity] duration-150 ${
                          active
                            ? "bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] border-[var(--color-terracotta)] font-semibold"
                            : "bg-[var(--color-surface)] text-[var(--color-ink-soft)] border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        <IngredientImage name={item.id} size="xs" alt={item.name_en} className="rounded-full" />
                        <span>{item.name_en}</span>
                        {active && <Check size={12} weight="bold" />}
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Custom Ingredient Input */}
      <form
        onSubmit={handleAddCustom}
        className="mt-5 pt-4 border-t border-[var(--color-border)]"
      >
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <MagnifyingGlass
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-muted)] pointer-events-none"
            />
            <label htmlFor="pantry-custom-input" className="sr-only">
              Add custom ingredient
            </label>
            <input
              id="pantry-custom-input"
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Add ingredient (e.g. Ginger)"
              className="w-full min-h-[44px] lg:min-h-[40px] pl-8 pr-3 py-1.5 text-xs bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-terracotta)] transition-opacity duration-150"
            />
          </div>
          <button
            type="submit"
            disabled={!customInput.trim()}
            className="min-h-[44px] lg:min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[var(--color-ink)] text-[var(--color-surface)] hover:opacity-90 disabled:opacity-35 disabled:pointer-events-none active:scale-[0.97] transition-[transform,opacity] duration-150 shrink-0 inline-flex items-center gap-1"
          >
            <Plus size={13} weight="bold" />
            <span>Add</span>
          </button>
        </div>
      </form>
    </div>
  );
}
