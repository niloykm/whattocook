"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Users, ChefHat, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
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
    <Link href={`/recipes/${recipe.slug}`} className="block h-full">
      <motion.article
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 group flex flex-col h-full font-bangla"
      >
        {/* Match Badge Overlay */}
        <div className="absolute top-3 left-3 z-10">
          {isComplete ? (
            <div className="flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-lg backdrop-blur-md">
              <CheckCircle2 size={14} />
              <span>{locale === "en" ? "100% Match — Ready to Cook!" : "১০০% মিল — রান্না শুরু করুন!"}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-amber-500 text-white px-3 py-1.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-lg backdrop-blur-md">
              <span>
                {locale === "bn"
                  ? `${toBengaliNumber(percentInt)}% মিল`
                  : `${percentInt}% Match`}
              </span>
            </div>
          )}
        </div>

        {/* 16:9 Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <Image
            src={recipe.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80"}
            alt={locale === "en" ? recipe.title_en : recipe.title_bn}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent pointer-events-none" />

          {/* Time badge */}
          <div className="absolute bottom-3 right-3">
            <span className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider bg-slate-900/80 text-white shadow-sm flex items-center gap-1">
              <Clock size={11} className="text-orange-400" />
              <span>
                {locale === "bn" ? toBengaliNumber(totalTime) + " মি." : `${totalTime}m`}
              </span>
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors line-clamp-1 leading-snug">
              {locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en}
            </h3>

            {/* Match Counts Bar */}
            <div className="flex items-center gap-3 mt-2 text-xs font-bold">
              <div className="flex items-center gap-1.5 text-slate-700">
                <CheckCircle2
                  size={14}
                  className={isComplete ? "text-emerald-500" : "text-amber-500"}
                />
                <span className={isComplete ? "text-emerald-700 font-extrabold" : "text-amber-800"}>
                  {locale === "bn"
                    ? `${toBengaliNumber(matchedCount)}/${toBengaliNumber(totalIngredients)} টি উপকরণ আছে`
                    : `${matchedCount}/${totalIngredients} ingredients`}
                </span>
              </div>
              {missingCount > 0 && (
                <div className="flex items-center gap-1 text-slate-400">
                  <XCircle size={13} />
                  <span>
                    {locale === "bn"
                      ? `${toBengaliNumber(missingCount)}টি নেই`
                      : `${missingCount} missing`}
                  </span>
                </div>
              )}
            </div>

            {/* Tags Bar */}
            <div className="flex items-center gap-2 mt-3 text-[11px] font-bold">
              <span className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700">
                {recipe.category}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                {recipe.cuisine}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-red-600">
            <span>{locale === "en" ? "Cook This Recipe →" : "রান্না শুরু করুন →"}</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
