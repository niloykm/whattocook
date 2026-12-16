"use client";

import React from "react";
import { motion } from "framer-motion";
import RecipeCardApi from "./RecipeCardApi";
import { Search, RotateCcw, Sparkles } from "lucide-react";

type Recipe = {
  id: number;
  slug: string;
  title_en: string;
  title_bn: string;
  image: string;
  cuisine: string;
  category: string;
  difficulty: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  createdAt: string;
};

type RecipesGridProps = {
  recipes: Recipe[];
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg overflow-hidden border border-stone-200 animate-pulse"
          >
            <div className="aspect-[16/10] bg-stone-200" />
            <div className="p-4 space-y-2.5">
              <div className="h-4 bg-stone-200 rounded w-3/4" />
              <div className="h-3 bg-stone-100 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-lg border border-stone-200">
        <div className="w-12 h-12 bg-stone-100 rounded-md flex items-center justify-center mx-auto mb-3 border border-stone-200">
          <Search size={22} className="text-stone-600" />
        </div>
        <h3 className="text-base font-semibold text-stone-900 mb-1">
          {locale === "en" ? "No recipes found" : "কোনো রেসিপি পাওয়া যায়নি"}
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mb-5">
          {searchQuery
            ? locale === "en"
              ? `No dishes matched "${searchQuery}". Try resetting filters or generating a custom recipe.`
              : `"${searchQuery}" এর সাথে কোনো খাবার মেলেনি। ফিল্টার রিসেট করুন অথবা এআই শেফ ব্যবহার করুন।`
            : locale === "en"
            ? "Try searching with different ingredients or keywords."
            : "ভিন্ন কীওয়ার্ড বা উপকরণ দিয়ে খুঁজে দেখুন।"}
        </p>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="min-h-[44px] px-4 py-2 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw size={13} />
              <span>{locale === "en" ? "Reset filters" : "ফিল্টার মুছুন"}</span>
            </button>
          )}
          {onOpenAIChef && (
            <button
              type="button"
              onClick={onOpenAIChef}
              className="min-h-[44px] px-4 py-2 rounded-md bg-orange-700 hover:bg-orange-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Sparkles size={13} />
              <span>{locale === "en" ? "Open AI Chef Studio" : "এআই শেফ স্টুডিও"}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {recipes.map((recipe, index) => (
        <motion.div
          key={recipe.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: Math.min(index, 8) * 0.03, ease: [0.23, 1, 0.32, 1] }}
        >
          <RecipeCardApi recipe={recipe} locale={locale} priority={index < 3} />
        </motion.div>
      ))}
    </motion.div>
  );
}
