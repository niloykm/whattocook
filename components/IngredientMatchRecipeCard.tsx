"use client";

import React from "react";
import Link from "next/link";
import { Clock, Check, WarningCircle, ArrowRight } from "@phosphor-icons/react";
import RecipeImage from "./RecipeImage";
import { toBengaliNumber } from "./LanguageProvider";

type Locale = "en" | "bn";

interface RecipeSummary {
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
  missingCount,
  locale = "en",
}: {
  recipe: RecipeSummary;
  matchPercent: number;
  matchedCount: number;
  totalIngredients: number;
  missingCount: number;
  locale?: Locale;
}) {
  const isComplete = matchPercent >= 0.99;
  const totalTime = (recipe.prep_time || 15) + (recipe.cook_time || 20);
  const percentInt = Math.round(matchPercent * 100);
  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;

  return (
    <Link href={`/recipes/${recipe.slug}`} className="block h-full group">
      <article className="wtc-card bg-[var(--color-card)] rounded-2xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-border-strong)] flex flex-col h-full">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-subtle)]">
          <RecipeImage
            src={recipe.image}
            alt={title}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="wtc-card-img"
          />
          <span
            className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold tabular-nums backdrop-blur-sm ${
              isComplete
                ? "bg-[var(--color-coriander)] text-white"
                : "bg-[#14110F]/80 text-[#F5EFE8]"
            }`}
          >
            {isComplete ? <Check size={11} weight="bold" /> : <WarningCircle size={12} weight="fill" />}
            <span>
              {locale === "bn"
                ? `${toBengaliNumber(percentInt)}% মিল`
                : `${percentInt}% match`}
            </span>
          </span>
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--color-ink-muted)] tabular-nums">
              <span>{recipe.cuisine}</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={12} weight="duotone" />
                {locale === "bn" ? `${toBengaliNumber(totalTime)} মি.` : `${totalTime}m`}
              </span>
            </div>

            <h3 className="font-display text-[17px] font-semibold leading-snug text-[var(--color-ink)] line-clamp-2 group-hover:text-[var(--color-terracotta-text)] transition-colors">
              {title}
            </h3>

            <div className="text-xs font-mono flex items-center gap-2 tabular-nums">
              <span className="text-[var(--color-coriander-text)] font-semibold">
                {locale === "bn"
                  ? `${toBengaliNumber(matchedCount)}টি আছে`
                  : `${matchedCount} on hand`}
              </span>
              <span className="text-[var(--color-ink-muted)]">·</span>
              <span className="text-[var(--color-ink-muted)]">
                {locale === "bn"
                  ? `${toBengaliNumber(missingCount)}টি নেই`
                  : `${missingCount} missing`}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs">
            <span className="text-[var(--color-ink-muted)] font-mono tabular-nums">
              {recipe.macros?.calories ? `${recipe.macros.calories} kcal` : recipe.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-terracotta-text)]">
              <span>{locale === "bn" ? "রান্না" : "Cook"}</span>
              <ArrowRight size={12} weight="bold" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
