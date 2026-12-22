"use client";

import React from "react";
import Link from "next/link";
import { Clock, ArrowRight, Users } from "@phosphor-icons/react";
import RecipeImage from "./RecipeImage";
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

export default function RecipeCardApi({
  recipe,
  locale = "en",
  priority = false,
}: {
  recipe: ApiRecipe;
  locale?: Locale;
  priority?: boolean;
}) {
  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;
  const totalTime = (recipe.prep_time || 15) + (recipe.cook_time || 20);

  return (
    <article className="wtc-card group bg-[var(--color-card)] rounded-2xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-border-strong)] flex flex-col h-full">
      {/* Clean 4:3 Dish Image — max 1 subtle top-left cuisine badge */}
      <Link
        href={`/recipes/${recipe.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-subtle)] block"
      >
        <RecipeImage
          src={recipe.image}
          alt={title}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="wtc-card-img"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#14110F]/75 backdrop-blur-sm text-[#F5EFE8]">
          {recipe.cuisine || "Deshi"}
        </span>
      </Link>

      {/* Decluttered Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-[var(--color-ink-muted)] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Clock size={13} weight="duotone" aria-hidden="true" />
              <span>
                {locale === "bn" ? `${toBengaliNumber(totalTime)} মি.` : `${totalTime}m`}
              </span>
            </span>
            <span>
              {recipe.macros?.calories
                ? locale === "bn"
                  ? `${toBengaliNumber(recipe.macros.calories)} kcal`
                  : `${recipe.macros.calories} kcal`
                : recipe.difficulty}
            </span>
          </div>

          <Link href={`/recipes/${recipe.slug}`} className="block">
            <h3 className="font-display text-[17px] font-semibold leading-snug text-[var(--color-ink)] line-clamp-2 group-hover:text-[var(--color-terracotta-text)] transition-colors duration-150">
              {title}
            </h3>
          </Link>
        </div>

        {/* Single-Row Footer */}
        <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted)] tabular-nums">
            <Users size={13} weight="regular" aria-hidden="true" />
            <span>
              {locale === "bn"
                ? `${toBengaliNumber(recipe.servings)} জন`
                : `${recipe.servings} srv`}
            </span>
          </span>

          <Link
            href={`/recipes/${recipe.slug}`}
            className="inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta)] hover:text-white text-xs font-semibold transition-colors duration-150"
          >
            <span>{locale === "bn" ? "রান্না" : "Cook"}</span>
            <ArrowRight size={12} weight="bold" />
          </Link>
        </div>
      </div>
    </article>
  );
}
