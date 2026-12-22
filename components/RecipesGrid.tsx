"use client";

import React from "react";
import { motion } from "framer-motion";
import RecipeCardApi from "./RecipeCardApi";
import { MagnifyingGlass, ArrowCounterClockwise, Sparkle } from "@phosphor-icons/react";
import { EASE } from "@/lib/motion";

type RecipeItem = {
  id: number;
  slug: string;
  title_en: string;
  title_bn: string;
  image: string;
  cuisine: string;
  category: string;
  foodCategory?: string | null;
  difficulty: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  createdAt: string;
  macros?: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
};

type RecipesGridProps = {
  recipes: RecipeItem[];
  loading: boolean;
  locale: "en" | "bn";
  searchQuery?: string;
  onResetFilters?: () => void;
  onOpenAIChef?: () => void;
};

export default function RecipesGrid({
  recipes,
  loading,
  locale,
  searchQuery,
  onResetFilters,
  onOpenAIChef,
}: RecipesGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-[var(--color-card)] rounded-2xl overflow-hidden border border-[var(--color-border)] animate-pulse"
          >
            <div className="aspect-[4/3] bg-[var(--color-surface-subtle)]" />
            <div className="p-4 space-y-2.5">
              <div className="h-3 bg-[var(--color-surface-subtle)] rounded-full w-1/3" />
              <div className="h-5 bg-[var(--color-surface-subtle)] rounded-full w-4/5" />
              <div className="pt-3 border-t border-[var(--color-border)] flex justify-between">
                <div className="h-3 bg-[var(--color-surface-subtle)] rounded-full w-16" />
                <div className="h-6 bg-[var(--color-surface-subtle)] rounded-full w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-[var(--color-card)] rounded-2xl border border-dashed border-[var(--color-border-strong)]">
        <div className="w-14 h-14 bg-[var(--color-terracotta-soft)] rounded-full flex items-center justify-center mx-auto mb-4 text-[var(--color-terracotta-text)]">
          <MagnifyingGlass size={24} weight="duotone" />
        </div>
        <h3 className="font-display text-xl font-semibold text-[var(--color-ink)] mb-1.5">
          {locale === "en" ? "No recipes match these filters" : "এই ফিল্টারে কোনো রেসিপি পাওয়া যায়নি"}
        </h3>
        <p className="text-sm text-[var(--color-ink-soft)] max-w-md mx-auto mb-6 leading-relaxed">
          {searchQuery
            ? locale === "en"
              ? `We couldn't find a dish for "${searchQuery}". Try clearing filters or let AI Chef craft one.`
              : `"${searchQuery}" এর সাথে কোনো খাবার মেলেনি। ফিল্টার মুছুন অথবা এআই শেফ দিয়ে তৈরি করুন।`
            : locale === "en"
            ? "Try relaxing one filter or exploring another cuisine."
            : "একটি ফিল্টার কমিয়ে বা ভিন্ন কুইজিন নির্বাচন করে দেখুন।"}
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-b4-ghost min-h-[44px] px-5 py-2 text-xs sm:text-sm"
            >
              <ArrowCounterClockwise size={15} weight="bold" />
              <span>{locale === "en" ? "Reset filters" : "ফিল্টার মুছুন"}</span>
            </button>
          )}
          {onOpenAIChef && (
            <button
              type="button"
              onClick={onOpenAIChef}
              className="btn-b4 min-h-[44px] px-5 py-2 text-xs sm:text-sm"
            >
              <Sparkle size={15} weight="duotone" />
              <span>{locale === "en" ? "Open AI Chef Studio" : "এআই শেফ স্টুডিও"}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {recipes.map((recipe, index) => (
        <motion.div
          key={recipe.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: Math.min(index, 8) * 0.025, ease: EASE }}
          className="h-full"
        >
          <RecipeCardApi recipe={recipe} locale={locale} priority={index < 3} />
        </motion.div>
      ))}
    </div>
  );
}
