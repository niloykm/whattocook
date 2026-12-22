"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Egg,
  Bird,
  Cow,
  Grains,
  Cheese,
  FishSimple,
  BowlSteam,
  ForkKnife,
  Plant,
  Pepper,
  Flame,
  Drop,
  Sparkle,
  Orange,
  Jar,
  Carrot,
  Bread,
  Check,
  Plus,
  X,
  ArrowCounterClockwise,
  MagnifyingGlass,
  CaretDown,
  CaretUp,
} from "@phosphor-icons/react";
import { FEATURED_PANTRY_CATEGORIES, PantryIconKey } from "@/data/recipes";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { SPRING, EASE } from "@/lib/motion";

interface PantryFilterProps {
  selectedPantry: string[];
  onToggleIngredient: (ingredient: string) => void;
  onClearPantry: () => void;
  matchCount?: number;
}

function PantryIcon({
  iconKey,
  active,
}: {
  iconKey: PantryIconKey;
  active: boolean;
}) {
  const weight: "duotone" | "regular" = active ? "duotone" : "regular";
  const cls = active
    ? "text-[var(--color-terracotta-text)] shrink-0"
    : "text-[var(--color-ink-soft)] shrink-0";
  const props = { size: 16, weight, className: cls, "aria-hidden": true as const };

  switch (iconKey) {
    case "egg":
      return <Egg {...props} />;
    case "chicken":
      return <Bird {...props} />;
    case "beef":
      return <Cow {...props} />;
    case "lentils":
      return <Grains {...props} />;
    case "paneer":
      return <Cheese {...props} />;
    case "fish":
      return <FishSimple {...props} />;
    case "shrimp":
      return <Flame {...props} />;
    case "rice":
      return <BowlSteam {...props} />;
    case "pasta":
      return <ForkKnife {...props} />;
    case "potato":
      return <Carrot {...props} />;
    case "onion":
      return <Plant {...props} />;
    case "garlic":
      return <Sparkle {...props} />;
    case "tomato":
      return <Orange {...props} />;
    case "spinach":
      return <Plant {...props} />;
    case "flour":
      return <Bread {...props} />;
    case "chili":
      return <Pepper {...props} />;
    case "cumin":
      return <Grains {...props} />;
    case "mustard-oil":
      return <Drop {...props} />;
    case "ghee":
      return <Jar {...props} />;
    case "yogurt":
      return <BowlSteam {...props} />;
    case "soy-sauce":
      return <Drop {...props} />;
    case "lemon":
      return <Orange {...props} />;
    default:
      return <Sparkle {...props} />;
  }
}

export default function PantryFilter({
  selectedPantry,
  onToggleIngredient,
  onClearPantry,
  matchCount,
}: PantryFilterProps) {
  const { locale, t } = useLanguage();
  const [customInput, setCustomInput] = useState("");
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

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
              {t("Your Pantry", "আপনার রান্নাঘরে যা আছে")}
            </h2>
            {selectedPantry.length > 0 && (
              <span className="px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] tabular-nums">
                {locale === "bn"
                  ? toBengaliNumber(selectedPantry.length)
                  : selectedPantry.length}
              </span>
            )}
          </div>
          <p className="text-xs text-[var(--color-ink-soft)] leading-relaxed">
            {t(
              "Select ingredients to rank matching recipes live.",
              "উপকরণ বেছে নিন — সাথে সাথে ম্যাচ শতাংশ দেখাবে।"
            )}
          </p>
        </div>

        {selectedPantry.length > 0 && (
          <button
            type="button"
            onClick={onClearPantry}
            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] rounded-full transition-colors shrink-0"
            title={t("Reset selected ingredients", "সব উপকরণ মুছুন")}
          >
            <ArrowCounterClockwise size={13} weight="bold" />
            <span>{t("Reset", "মুছুন")}</span>
          </button>
        )}
      </div>

      {/* Live Match Counter + Selected Chips */}
      <AnimatePresence initial={false}>
        {selectedPantry.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="py-3 border-b border-[var(--color-border)] space-y-2.5"
          >
            {matchCount !== undefined && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-coriander-soft)] text-[var(--color-coriander-text)] text-xs font-mono font-semibold tabular-nums">
                <Check size={12} weight="bold" />
                <span>
                  {locale === "bn"
                    ? `${toBengaliNumber(matchCount)}টি রেসিপি মিলেছে`
                    : `${matchCount} recipes ranked`}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1.5 flex-wrap">
              {selectedPantry.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onToggleIngredient(item)}
                  className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--color-ink)] text-[var(--color-surface)] hover:opacity-90 active:scale-[0.97] transition-[transform,opacity] duration-150"
                >
                  <span>{item}</span>
                  <X size={11} weight="bold" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categorized Phosphor Pantry Chips */}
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
                className="w-full min-h-[34px] flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors">
                    {locale === "bn" ? catGroup.category_bn : catGroup.category}
                  </span>
                  {selectedInCat > 0 && (
                    <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-semibold tabular-nums">
                      {locale === "bn" ? toBengaliNumber(selectedInCat) : selectedInCat}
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
                    const displayName = locale === "bn" ? item.name_bn : item.name_en;

                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        whileTap={{ scale: 0.96 }}
                        transition={SPRING}
                        onClick={() => onToggleIngredient(item.id)}
                        className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
                          active
                            ? "bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] border-[var(--color-terracotta)] font-semibold"
                            : "bg-[var(--color-surface)] text-[var(--color-ink-soft)] border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        <PantryIcon iconKey={item.iconKey} active={active} />
                        <span>{displayName}</span>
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
              {t("Add custom ingredient", "নতুন উপকরণ যোগ করুন")}
            </label>
            <input
              id="pantry-custom-input"
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder={t("Add ingredient (e.g. Ginger)", "উপকরণ লিখুন...")}
              className="w-full min-h-[40px] pl-8 pr-3 py-1.5 text-xs bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-terracotta)] transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={!customInput.trim()}
            className="min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[var(--color-ink)] text-[var(--color-surface)] hover:opacity-90 disabled:opacity-35 disabled:pointer-events-none active:scale-[0.97] transition-[transform,opacity] duration-150 shrink-0 inline-flex items-center gap-1"
          >
            <Plus size={13} weight="bold" />
            <span>{t("Add", "যোগ")}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
