"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Clock,
  Flame,
  Plus,
  Minus,
  Check,
  CookingPot,
  ArrowSquareOut,
  Lightbulb,
} from "@phosphor-icons/react";
import { Recipe } from "@/types/culinary";
import RecipeImage from "./RecipeImage";
import CookingModeModal from "./CookingModeModal";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { scaleIngredientQuantity } from "@/lib/quantity";
import { BACKDROP_VARIANTS, MODAL_VARIANTS } from "@/lib/motion";

interface RecipeModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function RecipeModal({ recipe, isOpen, onClose }: RecipeModalProps) {
  const { locale, t } = useLanguage();
  const [servings, setServings] = useState<number>(4);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [isCookingModeOpen, setIsCookingModeOpen] = useState(false);

  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings || 4);
      setCheckedIngredients({});
    }
  }, [recipe]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const title = recipe ? (locale === "bn" ? recipe.title_bn : recipe.title_en) : "";
  const description = recipe
    ? locale === "bn"
      ? recipe.description?.bn
      : recipe.description?.en
    : "";
  const scaleRatio = recipe ? servings / (recipe.servings || 4) : 1;

  return (
    <>
      <AnimatePresence>
        {isOpen && recipe && (
          <motion.div
            variants={BACKDROP_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[140] bg-[#14110F]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="recipe-modal-title"
              variants={MODAL_VARIANTS}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-auto relative flex flex-col max-h-[90vh]"
            >
              {/* Header Photo */}
              <div className="relative aspect-[16/8] w-full bg-[var(--color-surface-subtle)] shrink-0">
                <RecipeImage
                  src={recipe.image}
                  alt={title}
                  sizes="(max-width: 768px) 100vw, 672px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/80 via-[#14110F]/20 to-transparent pointer-events-none" />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t("Close recipe preview", "প্রিভিউ বন্ধ করুন")}
                  className="absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full bg-[#14110F]/80 hover:bg-[#14110F] text-[#F5EFE8] flex items-center justify-center active:scale-[0.97] transition-[transform,background-color] duration-150"
                >
                  <X size={18} weight="bold" />
                </button>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[#F5EFE8]">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#14110F]/80">
                    {recipe.cuisine} · {recipe.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#14110F]/80 tabular-nums">
                    <Clock size={12} weight="duotone" />
                    {recipe.prep_time}m + {recipe.cook_time}m
                  </span>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
                <div className="space-y-2">
                  <h2
                    id="recipe-modal-title"
                    className="font-display text-xl sm:text-2xl font-semibold text-[var(--color-ink)]"
                  >
                    {title}
                  </h2>
                  {description && (
                    <p className="text-xs sm:text-sm text-[var(--color-ink-soft)] leading-relaxed max-w-[65ch]">
                      {description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs tabular-nums">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-semibold">
                      <Flame size={12} weight="fill" />
                      {recipe.macros.calories} kcal
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink)] font-semibold">
                      {recipe.macros.protein}g protein
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink-soft)]">
                      {recipe.macros.carbs}g carbs
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink-soft)]">
                      {recipe.macros.fats}g fat
                    </span>
                  </div>
                </div>

                {/* Serving Scaler */}
                <div className="p-3.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[var(--color-ink)] block">
                      {t("Serving Scaler", "পরিমাণ স্কেলার")}
                    </span>
                    <span className="text-[11px] text-[var(--color-ink-muted)]">
                      {t("Updates every ingredient measure live", "স্বয়ংক্রিয়ভাবে উপকরণের মাপ পরিবর্তন হয়")}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1 bg-[var(--color-card)] border border-[var(--color-border)] rounded-full p-1">
                    <button
                      type="button"
                      aria-label={t("Decrease servings", "পরিমাণ কমান")}
                      onClick={() => setServings((p) => Math.max(1, p - 1))}
                      disabled={servings <= 1}
                      className="min-w-[34px] min-h-[34px] rounded-full flex items-center justify-center hover:bg-[var(--color-surface-subtle)] disabled:opacity-35 text-[var(--color-ink)]"
                    >
                      <Minus size={14} weight="bold" />
                    </button>
                    <span className="w-12 text-center font-mono text-xs font-semibold tabular-nums text-[var(--color-ink)]">
                      {locale === "bn" ? toBengaliNumber(servings) : servings} {t("srv", "জন")}
                    </span>
                    <button
                      type="button"
                      aria-label={t("Increase servings", "পরিমাণ বাড়ান")}
                      onClick={() => setServings((p) => Math.min(12, p + 1))}
                      disabled={servings >= 12}
                      className="min-w-[34px] min-h-[34px] rounded-full flex items-center justify-center hover:bg-[var(--color-surface-subtle)] disabled:opacity-35 text-[var(--color-ink)]"
                    >
                      <Plus size={14} weight="bold" />
                    </button>
                  </div>
                </div>

                {/* Checkable Ingredients */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <h3 className="font-mono uppercase tracking-wider font-semibold text-[var(--color-ink-muted)]">
                      {t("Ingredients Checklist", "উপকরণ তালিকা")}
                    </h3>
                    <span className="font-mono text-[var(--color-ink-muted)] tabular-nums">
                      {Object.values(checkedIngredients).filter(Boolean).length} /{" "}
                      {recipe.ingredients.length}
                    </span>
                  </div>

                  <ul className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                    {recipe.ingredients.map((ing, i) => {
                      const isChecked = Boolean(checkedIngredients[i]);
                      const name =
                        locale === "bn"
                          ? ing.name_bn || ing.name.bn
                          : ing.name.en || ing.name_en;
                      const unit = locale === "bn" ? ing.unit_bn : ing.unit_en;
                      const scaledQty = scaleIngredientQuantity(
                        ing.quantity,
                        scaleRatio,
                        ing.unit_en || unit,
                        locale
                      );

                      return (
                        <li key={i}>
                          <button
                            type="button"
                            aria-pressed={isChecked}
                            onClick={() =>
                              setCheckedIngredients((prev) => ({
                                ...prev,
                                [i]: !prev[i],
                              }))
                            }
                            className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left text-xs transition-colors ${
                              isChecked
                                ? "bg-[var(--color-coriander-soft)]/50 border-[var(--color-coriander)]/35 text-[var(--color-ink-muted)]"
                                : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-border-strong)]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                                  isChecked
                                    ? "bg-[var(--color-coriander)] border-[var(--color-coriander)] text-white"
                                    : "border-[var(--color-border-strong)] bg-[var(--color-card)]"
                                }`}
                              >
                                {isChecked && <Check size={10} weight="bold" />}
                              </span>
                              <span className={isChecked ? "line-through truncate" : "font-medium truncate"}>
                                {name}
                              </span>
                            </span>
                            <span className="font-mono font-semibold text-[var(--color-terracotta-text)] shrink-0 tabular-nums">
                              {scaledQty} {unit}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {recipe.substitutions && recipe.substitutions.length > 0 && (
                  <div className="p-3 rounded-xl bg-[var(--color-turmeric-soft)] text-[var(--color-turmeric-text)] text-xs space-y-1">
                    <span className="font-semibold inline-flex items-center gap-1.5">
                      <Lightbulb size={14} weight="duotone" />
                      {t("Smart Swap", "বিকল্প উপকরণ")}
                    </span>
                    {recipe.substitutions.map((sub, i) => (
                      <p key={i}>
                        <strong>{locale === "bn" ? sub.ingredient.bn : sub.ingredient.en}</strong>
                        {" → "}
                        {locale === "bn" ? sub.substitute.bn : sub.substitute.en}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 sm:p-5 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] flex items-center justify-between gap-3 shrink-0">
                <Link
                  href={`/recipes/${recipe.slug}`}
                  className="btn-b4-ghost min-h-[42px] px-4 py-2 text-xs"
                >
                  <ArrowSquareOut size={14} weight="bold" />
                  <span>{t("Full Recipe", "পূর্ণ পৃষ্ঠা")}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsCookingModeOpen(true)}
                  className="btn-b4 min-h-[42px] px-5 py-2 text-xs sm:text-sm"
                >
                  <CookingPot size={15} weight="duotone" />
                  <span>{t("Start Cook Mode", "কুকিং মোড")}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {recipe && (
        <CookingModeModal
          recipe={recipe}
          servings={servings}
          isOpen={isCookingModeOpen}
          onClose={() => setIsCookingModeOpen(false)}
        />
      )}
    </>
  );
}
