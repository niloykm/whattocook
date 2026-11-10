"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Recipe } from "@/types/culinary";
import {
  X,
  Clock,
  Flame,
  ChefHat,
  Plus,
  Minus,
  Check,
  Utensils,
  Share2,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import CookingModeModal from "./CookingModeModal";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";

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

  // Sync baseline servings when recipe changes
  React.useEffect(() => {
    if (recipe) {
      setServings(recipe.servings || 4);
      setCheckedIngredients({});
    }
  }, [recipe]);

  if (!isOpen || !recipe) return null;

  const title = locale === "bn" ? recipe.title_bn : recipe.title_en;
  const description = locale === "bn" ? recipe.description?.bn : recipe.description?.en;
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0);
  const scaleRatio = servings / (recipe.servings || 4);

  const toggleIngredientChecked = (idx: number) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleServingChange = (delta: number) => {
    setServings((prev) => Math.max(1, Math.min(12, prev + delta)));
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto font-bangla">
        {/* Modal Dialog */}
        <div
          role="dialog"
          aria-modal="true"
          className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg max-w-2xl w-full shadow-xl overflow-hidden my-auto relative animate-in"
        >
          {/* Header image strip */}
          <div className="relative aspect-[21/9] sm:aspect-[16/7] w-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
            <Image
              src={recipe.image}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-md bg-stone-900/80 hover:bg-stone-900 text-stone-200 flex items-center justify-center transition-colors"
            >
              <X size={16} />
            </button>

            {/* Badges on hero image */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-900/80 backdrop-blur-xs uppercase border border-stone-700 font-semibold">
                {recipe.cuisine} · {recipe.category}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-900/80 backdrop-blur-xs text-amber-300 font-semibold tabular-nums">
                ⏱ {recipe.prep_time}m prep · {recipe.cook_time}m cook
              </span>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            {/* Title & Quick Stats */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  {title}
                </h2>
              </div>
              {description && (
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">
                  {description}
                </p>
              )}

              {/* Macro & Nutrition Pills */}
              <div className="flex items-center gap-2 flex-wrap mt-3 text-xs font-mono text-stone-600 dark:text-stone-300">
                <span className="px-2 py-1 rounded bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 tabular-nums">
                  🔥 {recipe.macros.calories} kcal
                </span>
                <span className="px-2 py-1 rounded bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 tabular-nums font-semibold text-stone-800 dark:text-stone-200">
                  💪 {recipe.macros.protein}g protein
                </span>
                <span className="px-2 py-1 rounded bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 tabular-nums">
                  🌾 {recipe.macros.carbs}g carbs
                </span>
                <span className="px-2 py-1 rounded bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 tabular-nums">
                  🥑 {recipe.macros.fats}g fat
                </span>
              </div>
            </div>

            {/* Serving Size Scaler */}
            <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 block">
                  {t("Serving Size Scaler", "পরিমাণ গুণক")}
                </span>
                <span className="text-[11px] text-stone-500 dark:text-stone-400">
                  {t("Auto-recalculates all ingredient weights", "স্বয়ংক্রিয়ভাবে উপকরণের মাপ পরিবর্তিত হয়")}
                </span>
              </div>

              {/* Scaler Controls */}
              <div className="flex items-center gap-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-md p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleServingChange(-1)}
                  disabled={servings <= 1}
                  className="w-7 h-7 rounded flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-30 disabled:pointer-events-none text-stone-700 dark:text-stone-300 transition-colors"
                >
                  <Minus size={13} />
                </button>

                <span className="w-12 text-center font-mono font-bold text-xs tabular-nums text-stone-900 dark:text-stone-100">
                  {locale === "bn" ? toBengaliNumber(servings) : servings} {t("srv", "জন")}
                </span>

                <button
                  type="button"
                  onClick={() => handleServingChange(1)}
                  disabled={servings >= 12}
                  className="w-7 h-7 rounded flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-30 disabled:pointer-events-none text-stone-700 dark:text-stone-300 transition-colors"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            {/* Interactive Ingredient Checklist */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-stone-700 dark:text-stone-300">
                  {t("Interactive Ingredients Checklist", "উপকরণ তালিকা (টিক চিহ্ন দিন)")}
                </h3>
                <span className="text-[11px] font-mono text-stone-500 tabular-nums">
                  {Object.values(checkedIngredients).filter(Boolean).length} / {recipe.ingredients.length} {t("ready", "প্রস্তুত")}
                </span>
              </div>

              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {recipe.ingredients.map((ing, i) => {
                  const isChecked = checkedIngredients[i];
                  const scaledQty = Math.round(ing.quantity * scaleRatio * 10) / 10;
                  const ingName = locale === "bn" ? ing.name_bn || ing.name.bn : ing.name_en || ing.name.en;
                  const ingUnit = locale === "bn" ? ing.unit_bn : ing.unit_en;

                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleIngredientChecked(i)}
                      className={`w-full flex items-center justify-between p-2 rounded-md text-left transition-colors text-xs border ${
                        isChecked
                          ? "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-stone-500"
                          : "bg-white dark:bg-stone-900 border-stone-200/80 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/50 text-stone-900 dark:text-stone-100"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                            isChecked
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : "border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800"
                          }`}
                        >
                          {isChecked && <Check size={11} className="stroke-[3]" />}
                        </div>
                        <span className={isChecked ? "line-through text-stone-400 dark:text-stone-500" : "font-medium"}>
                          {ingName}
                        </span>
                      </div>

                      <span className="font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                        {locale === "bn" ? toBengaliNumber(scaledQty) : scaledQty} {ingUnit}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recipe Substitutions (if available) */}
            {recipe.substitutions && recipe.substitutions.length > 0 && (
              <div className="p-3 rounded-md bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-800 text-xs">
                <span className="font-semibold text-stone-800 dark:text-stone-200 block mb-1">
                  💡 {t("Missing an ingredient? Smart Kitchen Swaps:", "উপকরণ কম? সহজে বদল করুন:")}
                </span>
                <ul className="space-y-1 text-stone-600 dark:text-stone-400">
                  {recipe.substitutions.map((sub, i) => (
                    <li key={i}>
                      <span className="font-medium text-stone-900 dark:text-stone-200">
                        {locale === "bn" ? sub.ingredient.bn : sub.ingredient.en} →{" "}
                        {locale === "bn" ? sub.substitute.bn : sub.substitute.en}
                      </span>
                      : {locale === "bn" ? sub.reason.bn : sub.reason.en}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Modal Action Footer */}
          <div className="p-4 sm:p-5 border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/80 flex items-center justify-between gap-3">
            <Link
              href={`/recipes/${recipe.slug}`}
              className="px-3.5 py-2 rounded-md text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors flex items-center gap-1.5"
            >
              <ExternalLink size={13} />
              <span>{t("Full Page View", "পূর্ণ পৃষ্ঠা দেখুন")}</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCookingModeOpen(true)}
              className="py-2.5 px-5 rounded-md bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors active:scale-95"
            >
              <Utensils size={14} />
              <span>{t("Start Step-by-Step Cooking", "ধাপে ধাপে রান্না শুরু করুন")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Step-by-Step Cooking Mode Walkthrough */}
      <CookingModeModal
        recipe={recipe}
        servings={servings}
        isOpen={isCookingModeOpen}
        onClose={() => setIsCookingModeOpen(false)}
      />
    </>
  );
}
