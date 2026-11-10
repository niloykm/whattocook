"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Recipe, Ingredient } from "@/types/culinary";
import { Clock, ChefHat, Flame, Check, AlertCircle, Sparkles, ArrowRight, Utensils } from "lucide-react";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";

interface RecipeCardProps {
  recipe: Recipe;
  matchPercent?: number;
  matchedCount?: number;
  totalIngredients?: number;
  missingIngredients?: Ingredient[];
  onCookThis?: (recipe: Recipe) => void;
  priority?: boolean;
}

export default function RecipeCard({
  recipe,
  matchPercent,
  matchedCount,
  totalIngredients,
  missingIngredients = [],
  onCookThis,
  priority = false,
}: RecipeCardProps) {
  const { locale, t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;
  const description = locale === "bn" ? recipe.description?.bn : recipe.description?.en;
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0);

  // Match status pill calculation
  const totalIng = totalIngredients ?? recipe.ingredients.length;
  const matchedIng = matchedCount ?? 0;
  const isPantryFiltered = matchedIng > 0;
  const isAllMatched = isPantryFiltered && matchedIng >= totalIng;
  const missingCount = isPantryFiltered ? Math.max(0, totalIng - matchedIng) : 0;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg overflow-hidden shadow-xs hover:shadow-md hover:border-stone-300 dark:hover:border-stone-700 transition-all duration-200 flex flex-col h-full"
    >
      {/* 16:10 Authentic Food Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
        <Link href={`/recipes/${recipe.slug}`} className="block w-full h-full relative">
          <Image
            src={recipe.image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-103"
            priority={priority}
          />
        </Link>

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none gap-2">
          {/* Cuisine Pill */}
          <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium tracking-wide bg-stone-900/85 backdrop-blur-md text-stone-100 border border-stone-700/60 uppercase">
            {recipe.cuisine}
          </span>

          {/* Dynamic Pantry Match Score Badge */}
          {isPantryFiltered && (
            <span
              className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-tight shadow-xs border backdrop-blur-md tabular-nums flex items-center gap-1 ${
                isAllMatched
                  ? "bg-emerald-600/90 text-white border-emerald-500"
                  : missingCount <= 2
                  ? "bg-amber-600/90 text-white border-amber-500"
                  : "bg-stone-900/80 text-stone-200 border-stone-700"
              }`}
            >
              {isAllMatched ? (
                <>
                  <Check size={11} className="stroke-[3]" />
                  <span>
                    {locale === "bn"
                      ? `✓ ${toBengaliNumber(matchedIng)}/${toBengaliNumber(totalIng)} প্যান্ট্রিতে আছে`
                      : `✓ ${matchedIng}/${totalIng} in pantry`}
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle size={11} />
                  <span>
                    {locale === "bn"
                      ? `⚠ বাকি ${toBengaliNumber(missingCount)}টি উপকরণ`
                      : `⚠ missing ${missingCount} item${missingCount > 1 ? "s" : ""}`}
                  </span>
                </>
              )}
            </span>
          )}
        </div>

        {/* Bottom Time & Macro Badge on Image */}
        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] font-mono pointer-events-none">
          <span className="inline-flex items-center gap-1 bg-stone-950/60 backdrop-blur-xs px-2 py-0.5 rounded-md tabular-nums">
            <Clock size={11} className="text-amber-400" />
            <span>
              {locale === "bn"
                ? `${toBengaliNumber(totalTime)}মি`
                : `${totalTime}m total`}
            </span>
          </span>

          <span className="inline-flex items-center gap-1 bg-stone-950/60 backdrop-blur-xs px-2 py-0.5 rounded-md tabular-nums">
            <Flame size={11} className="text-orange-400" />
            <span>
              {locale === "bn"
                ? `${toBengaliNumber(recipe.macros.calories)} kcal`
                : `${recipe.macros.calories} kcal`}
            </span>
          </span>
        </div>

        {/* Hover / Quick-Peek Affordance Overlay */}
        <div
          className={`absolute inset-0 bg-stone-950/90 backdrop-blur-xs p-4 flex flex-col justify-between transition-opacity duration-200 ${
            isHovered ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-300 pb-2 border-b border-stone-800">
              <span className="uppercase tracking-wider font-semibold">
                {t("Pantry Breakdown", "উপকরণ বিশ্লেষণ")}
              </span>
              <span className="tabular-nums">
                {recipe.prep_time}m prep · {recipe.cook_time}m cook
              </span>
            </div>

            {/* Needed / Missing items list */}
            <div className="mt-2.5 space-y-1.5 max-h-24 overflow-y-auto pr-1">
              {isPantryFiltered && missingIngredients.length > 0 ? (
                <>
                  <p className="text-[11px] text-amber-400 font-medium">
                    {t("Missing from pantry:", "প্যান্ট্রিতে যা নেই:")}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {missingIngredients.slice(0, 4).map((ing, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 text-[10px] bg-stone-800 text-stone-200 rounded border border-stone-700"
                      >
                        {locale === "bn" ? ing.name_bn || ing.name.bn : ing.name_en || ing.name.en}
                      </span>
                    ))}
                    {missingIngredients.length > 4 && (
                      <span className="text-[10px] text-stone-400 self-center">
                        +{missingIngredients.length - 4} more
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-[11px] text-emerald-400 font-medium">
                    {t("Key ingredients:", "মূল উপকরণসমূহ:")}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {recipe.ingredients.slice(0, 5).map((ing, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 text-[10px] bg-stone-800 text-stone-200 rounded border border-stone-700"
                      >
                        {locale === "bn" ? ing.name_bn || ing.name.bn : ing.name_en || ing.name.en}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quick-Peek Action Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-stone-800">
            {onCookThis && (
              <button
                type="button"
                onClick={() => onCookThis(recipe)}
                className="flex-1 py-1.5 px-3 rounded-md bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <Utensils size={13} />
                <span>{t("Cook This", "রান্না শুরু")}</span>
              </button>
            )}
            <Link
              href={`/recipes/${recipe.slug}`}
              className="py-1.5 px-3 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
            >
              <span>{t("Details", "বিস্তারিত")}</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Metadata Micro-Bar */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 font-mono mb-1.5">
            <span className="font-semibold text-stone-700 dark:text-stone-300">
              {recipe.difficulty}
            </span>
            <span className="tabular-nums">
              {recipe.macros.protein}g protein · {recipe.macros.carbs}g carb
            </span>
          </div>

          {/* Recipe Title */}
          <Link href={`/recipes/${recipe.slug}`} className="block group-hover:text-orange-600 transition-colors">
            <h3 className="text-sm sm:text-base font-semibold tracking-tight text-stone-900 dark:text-stone-100 line-clamp-1">
              {title}
            </h3>
          </Link>

          {/* Short description */}
          {description && (
            <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 mt-1 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Bottom Tag Pills & Quick Action */}
        <div className="pt-2 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap overflow-hidden">
            {recipe.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200/50 dark:border-stone-700/50"
              >
                {tag}
              </span>
            ))}
          </div>

          {onCookThis && (
            <button
              type="button"
              onClick={() => onCookThis(recipe)}
              className="text-[11px] font-semibold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 shrink-0 flex items-center gap-0.5"
            >
              <span>{t("Cook", "রান্না")}</span>
              <ArrowRight size={11} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
