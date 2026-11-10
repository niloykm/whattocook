"use client";

import React from "react";
import { motion } from "framer-motion";
import RecipeCardApi from "./RecipeCardApi";
import { Search } from "lucide-react";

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
};

export default function RecipesGrid({
  recipes,
  loading,
  locale,
  searchQuery,
}: RecipesGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-stone-900 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-800 animate-pulse"
          >
            <div className="aspect-[16/10] bg-stone-200 dark:bg-stone-800" />
            <div className="p-4 space-y-2.5">
              <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded w-3/4" />
              <div className="h-3 bg-stone-200 dark:bg-stone-800 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800">
        <div className="w-12 h-12 bg-stone-100 dark:bg-stone-800 rounded-md flex items-center justify-center mx-auto mb-3">
          <Search size={22} className="text-stone-400" />
        </div>
        <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-1">
          {locale === "en" ? "No recipes found" : "কোনো রেসিপি পাওয়া যায়নি"}
        </h3>
        <p className="text-xs text-stone-500 font-medium">
          {locale === "en"
            ? "Try searching with different ingredients or keywords"
            : "ভিন্ন কীওয়ার্ড বা উপকরণ দিয়ে খুঁজে দেখুন"}
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {recipes.map((recipe, index) => (
        <motion.div
          key={recipe.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: index * 0.03 }}
        >
          <RecipeCardApi recipe={recipe} locale={locale} priority={index < 3} />
        </motion.div>
      ))}
    </motion.div>
  );
}
