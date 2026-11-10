"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Users, ChefHat, Check, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { toBengaliNumber } from "./LanguageProvider";

type Locale = "en" | "bn";

interface Recipe {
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
  macros?: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
}

export default function IngredientMatchRecipeCard({
  recipe,
  matchPercent,
  matchedCount,
  totalIngredients,
  missingCount,
  locale = "en",
}: {
  recipe: Recipe;
  matchPercent: number;
  matchedCount: number;
  totalIngredients: number;
  missingCount: number;
  locale?: Locale;
}) {
  const isComplete = matchPercent >= 0.99;
  const totalTime = (recipe.prep_time || 15) + (recipe.cook_time || 20);
  const percentInt = Math.round(matchPercent * 100);

  return (
    <Link href={`/recipes/${recipe.slug}`} className="block h-full group">
      <motion.article
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white dark:bg-stone-900 rounded-lg overflow-hidden shadow-xs hover:shadow-md border border-stone-200 dark:border-stone-800 transition-all flex flex-col h-full font-bangla"
      >
        {/* Match Badge Overlay */}
        <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
          {isComplete ? (
            <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold uppercase tracking-tight shadow-xs backdrop-blur-md">
              <Check size={12} className="stroke-[3]" />
              <span>{locale === "en" ? "100% Ready to Cook" : "১০০% রেডি"}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 bg-amber-600 text-white px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold uppercase tracking-tight shadow-xs backdrop-blur-md tabular-nums">
              <AlertCircle size={12} />
              <span>
                {locale === "bn"
                  ? `${toBengaliNumber(percentInt)}% মিল`
                  : `${percentInt}% Match`}
              </span>
            </div>
          )}
        </div>

        {/* 16:10 Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-800">
          <Image
            src={recipe.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80"}
            alt={locale === "en" ? recipe.title_en : recipe.title_bn}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent pointer-events-none" />

          {/* Time badge */}
          <div className="absolute bottom-2.5 right-2.5 pointer-events-none">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-stone-900/80 text-white shadow-xs flex items-center gap-1 tabular-nums backdrop-blur-xs">
              <Clock size={11} className="text-amber-400" />
              <span>
                {locale === "bn" ? toBengaliNumber(totalTime) + " মি." : `${totalTime}m`}
              </span>
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 mb-1">
              <span>{recipe.cuisine}</span>
              <span className="text-stone-700 dark:text-stone-300 font-medium">
                {recipe.difficulty}
              </span>
            </div>

            <h3 className="text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100 line-clamp-1 group-hover:text-orange-600 transition-colors tracking-tight">
              {locale === "en" ? recipe.title_en : recipe.title_bn}
            </h3>

            {/* Match info row */}
            <div className="mt-2 text-xs font-mono text-stone-600 dark:text-stone-400 flex items-center gap-2">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold tabular-nums">
                {locale === "bn"
                  ? `${toBengaliNumber(matchedCount)}টি আছে`
                  : `${matchedCount} on hand`}
              </span>
              <span>·</span>
              <span className="text-amber-600 dark:text-amber-400 tabular-nums">
                {locale === "bn"
                  ? `${toBengaliNumber(missingCount)}টি নেই`
                  : `${missingCount} missing`}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs">
            <span className="text-stone-500 font-mono text-[11px] tabular-nums">
              {recipe.macros?.calories ? `${recipe.macros.calories} kcal` : ""}
            </span>
            <span className="font-semibold text-orange-600 dark:text-orange-400 flex items-center gap-0.5">
              <span>{locale === "bn" ? "রান্না শুরু" : "Cook"}</span>
              <ArrowRight size={11} />
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
