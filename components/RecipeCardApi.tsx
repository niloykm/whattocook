"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Users, ChefHat, Flag, Flame, ArrowRight } from "lucide-react";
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
      ? "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800"
      : recipe.difficulty === "Medium"
      ? "text-amber-700 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800"
      : "text-rose-700 bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-stone-900 rounded-lg overflow-hidden shadow-xs hover:shadow-md border border-stone-200 dark:border-stone-800 transition-all group flex flex-col font-bangla h-full"
    >
      {/* 16:10 Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <Link href={`/recipes/${recipe.slug}`} className="block w-full h-full relative">
          <Image
            src={recipe.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80"}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-103"
            priority={priority}
          />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent pointer-events-none" />

        {/* Top-Left: Cuisine Pill */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium uppercase tracking-wider bg-stone-900/85 backdrop-blur-md text-stone-100 border border-stone-700/60">
            {recipe.cuisine || "Deshi"}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider border backdrop-blur-md ${difficultyColor}`}
          >
            {recipe.difficulty}
          </span>
        </div>

        {/* Top-Right: Time Tag */}
        <div className="absolute top-2.5 right-2.5 pointer-events-none">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-stone-900/85 backdrop-blur-md text-stone-100 border border-stone-700/60 flex items-center gap-1 tabular-nums">
            <Clock size={11} className="text-amber-400" />
            <span>
              {locale === "bn" ? toBengaliNumber(totalTime) + " মি." : `${totalTime}m`}
            </span>
          </span>
        </div>

        {/* Bottom Category & Calories */}
        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white pointer-events-none">
          <span className="text-[11px] font-mono font-medium drop-shadow-xs px-2 py-0.5 rounded bg-stone-950/60 backdrop-blur-xs">
            {recipe.category}
          </span>
          {recipe.macros?.calories && (
            <span className="text-[11px] font-mono font-semibold text-amber-300 drop-shadow-xs flex items-center gap-1 bg-stone-950/60 backdrop-blur-xs px-2 py-0.5 rounded tabular-nums">
              <Flame size={11} className="text-orange-400" />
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
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <Link href={`/recipes/${recipe.slug}`} className="block group-hover:text-orange-600 transition-colors">
            <h3 className="text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100 line-clamp-1 tracking-tight">
              {title}
            </h3>
          </Link>

          {/* Micro-Metadata */}
          <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 dark:text-stone-400 mt-1.5 tabular-nums">
            <span>
              {recipe.prep_time || 15}m prep · {recipe.cook_time || 20}m cook
            </span>
            {recipe.macros?.protein && (
              <span className="font-medium text-stone-700 dark:text-stone-300">
                {recipe.macros.protein}g protein
              </span>
            )}
          </div>
        </div>

        {/* Footer info and button */}
        <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] font-mono text-stone-500">
            <Users size={12} />
            <span className="tabular-nums">
              {locale === "bn" ? toBengaliNumber(recipe.servings) : recipe.servings}{" "}
              {locale === "bn" ? "জন" : "servings"}
            </span>
          </div>

          <Link
            href={`/recipes/${recipe.slug}`}
            className="text-[11px] font-semibold text-orange-600 dark:text-orange-400 hover:text-orange-700 flex items-center gap-0.5"
          >
            <span>{locale === "bn" ? "দেখুন" : "Cook"}</span>
            <ArrowRight size={11} />
          </Link>
        </div>
      </div>

      {showReport && (
        <ReportModal
          recipeId={recipe.id}
          onClose={() => setShowReport(false)}
        />
      )}
    </motion.article>
  );
}
