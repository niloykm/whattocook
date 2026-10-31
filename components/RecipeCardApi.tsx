"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Users, ChefHat, Flag, Flame, Sparkles } from "lucide-react";
import Link from "next/link";
import ReportModal from "./ReportModal";
import { toBengaliNumber } from "./LanguageProvider";

type Locale = "en" | "bn";

type ApiRecipe = {
  id: number;
  slug: string;
  title_en: string;
  title_bn: string;
  image: string;
  cuisine: string;
  category: string;
  foodCategory?: string;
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
  spiceLevel?: {
    en: string;
    bn: string;
  };
  ingredients?: Array<{
    id: number;
    ingredient_id: number;
    quantity: string;
    unit_en: string;
    unit_bn: string;
    notes_en: string | null;
    notes_bn: string | null;
    ingredient: {
      id: number;
      name_en: string;
      name_bn: string;
      img: string;
    };
  }>;
};

export default function RecipeCardApi({
  recipe,
  locale = "en",
  priority = false,
}: {
  recipe: ApiRecipe;
  locale?: Locale;
  priority?: boolean;
}) {
  const [showReport, setShowReport] = useState(false);
  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;
  const totalTime = (recipe.prep_time || 15) + (recipe.cook_time || 20);

  const difficultyColor =
    recipe.difficulty === "Easy"
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : recipe.difficulty === "Medium"
      ? "text-amber-700 bg-amber-50 border-amber-200"
      : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 group flex flex-col font-bangla h-full"
    >
      {/* 16:9 Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Link href={`/recipes/${recipe.slug}`} className="block w-full h-full">
          <Image
            src={recipe.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80"}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={priority}
          />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/10 pointer-events-none" />

        {/* Top-Left: Cuisine Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider bg-white/95 backdrop-blur-md text-slate-800 shadow-sm border border-white/50">
            {recipe.cuisine || "Deshi"}
          </span>
          <span
            className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border shadow-sm backdrop-blur-md ${difficultyColor}`}
          >
            {recipe.difficulty}
          </span>
        </div>

        {/* Top-Right: Time Tag */}
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider bg-slate-900/80 backdrop-blur-md text-white shadow-sm flex items-center gap-1">
            <Clock size={11} className="text-orange-400" />
            <span>
              {locale === "bn" ? toBengaliNumber(totalTime) + " মি." : `${totalTime}m`}
            </span>
          </span>
        </div>

        {/* Bottom Category Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="text-xs font-bold drop-shadow-sm px-2 py-0.5 rounded-md bg-black/30 backdrop-blur-xs">
            {recipe.category}
          </span>
          {recipe.macros?.calories && (
            <span className="text-xs font-extrabold text-amber-300 drop-shadow-sm flex items-center gap-1">
              <Flame size={12} className="text-orange-400" />
              <span>
                {locale === "bn"
                  ? toBengaliNumber(recipe.macros.calories) + " kcal"
                  : `${recipe.macros.calories} kcal`}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Card Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <Link href={`/recipes/${recipe.slug}`}>
            <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors line-clamp-1 leading-snug">
              {title}
            </h3>
          </Link>

          {/* Macros & Servings pills */}
          <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-bold text-slate-500">
            <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md">
              <Users size={12} className="text-slate-400" />
              <span>
                {locale === "bn"
                  ? toBengaliNumber(recipe.servings || 4) + " জন"
                  : `${recipe.servings || 4} serves`}
              </span>
            </span>

            {recipe.macros?.protein && (
              <span className="flex items-center gap-1 bg-red-50 text-red-700 px-2 py-0.5 rounded-md font-extrabold">
                <span>💪</span>
                <span>
                  {locale === "bn"
                    ? toBengaliNumber(recipe.macros.protein) + "g প্রোটিন"
                    : `${recipe.macros.protein}g Protein`}
                </span>
              </span>
            )}
          </div>

          {/* Ingredients Snippet */}
          {recipe.ingredients && recipe.ingredients.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {recipe.ingredients.slice(0, 3).map((ing, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-semibold px-2 py-0.5 bg-slate-50 text-slate-600 rounded-md border border-slate-100"
                >
                  {locale === "bn"
                    ? ing.ingredient?.name_bn || ing.ingredient?.name_en
                    : ing.ingredient?.name_en}
                </span>
              ))}
              {recipe.ingredients.length > 3 && (
                <span className="text-[10px] font-bold text-slate-400 px-1 py-0.5">
                  +{recipe.ingredients.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* CTA Button */}
        <Link
          href={`/recipes/${recipe.slug}`}
          className="w-full py-2.5 sm:py-3 px-4 bg-slate-900 hover:bg-red-600 text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-200 text-center flex items-center justify-center gap-1.5 active:scale-95 shadow-xs"
        >
          <span>{locale === "en" ? "Cook This Now →" : "এখনই রান্না করুন →"}</span>
        </Link>
      </div>

      {showReport && (
        <ReportModal recipeId={recipe.id} onClose={() => setShowReport(false)} />
      )}
    </motion.article>
  );
}
