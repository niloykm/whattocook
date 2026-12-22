"use client";

import React from "react";
import Link from "next/link";
import { Clock, ArrowRight, Check } from "@phosphor-icons/react";
import { Recipe, Ingredient } from "@/types/culinary";
import RecipeImage from "./RecipeImage";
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
  onCookThis,
  priority = false,
}: RecipeCardProps) {
  const { locale, t } = useLanguage();

  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0);
  const totalIng = totalIngredients ?? recipe.ingredients.length;
  const matchedIng = matchedCount ?? 0;
  const hasPantryMatch = matchedIng > 0;
  const percentInt =
    matchPercent !== undefined
      ? Math.round(matchPercent * 100)
      : totalIng > 0
      ? Math.round((matchedIng / totalIng) * 100)
      : 0;
  const isFullMatch = hasPantryMatch && percentInt >= 100;

  return (
    <article className="wtc-card group bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Clean 4:3 Dish Photo — max 1 subtle top-left cuisine badge */}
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
          {recipe.cuisine}
        </span>
      </Link>

      {/* Decluttered Card Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
            <span className="inline-flex items-center gap-1 text-[var(--color-ink-muted)]">
              <Clock size={13} weight="duotone" aria-hidden="true" />
              <span>
                {locale === "bn" ? `${toBengaliNumber(totalTime)} মি.` : `${totalTime}m`}
              </span>
            </span>

            {hasPantryMatch ? (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  isFullMatch
                    ? "bg-[var(--color-coriander-soft)] text-[var(--color-coriander-text)]"
                    : "bg-[var(--color-turmeric-soft)] text-[var(--color-turmeric-text)]"
                }`}
              >
                {isFullMatch && <Check size={11} weight="bold" />}
                <span>
                  {locale === "bn"
                    ? `${toBengaliNumber(percentInt)}% মিল`
                    : `${percentInt}% match`}
                </span>
              </span>
            ) : (
              <span className="text-[var(--color-ink-muted)]">
                {locale === "bn"
                  ? `${toBengaliNumber(recipe.macros.protein)}g প্রোটিন`
                  : `${recipe.macros.protein}g protein`}
              </span>
            )}
          </div>

          <Link href={`/recipes/${recipe.slug}`} className="block">
            <h3 className="font-display text-[17px] font-semibold leading-snug text-[var(--color-ink)] line-clamp-2 group-hover:text-[var(--color-terracotta-text)] transition-colors duration-150">
              {title}
            </h3>
          </Link>
        </div>

        {/* Clean Single-Row Footer */}
        <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--color-ink-muted)]">
            {recipe.difficulty}
          </span>

          {onCookThis ? (
            <button
              type="button"
              onClick={() => onCookThis(recipe)}
              className="inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta)] hover:text-white text-xs font-semibold active:scale-[0.97] transition-[transform,background-color,color] duration-150"
            >
              <span>{t("Cook", "রান্না")}</span>
              <ArrowRight size={12} weight="bold" />
            </button>
          ) : (
            <Link
              href={`/recipes/${recipe.slug}`}
              className="inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta)] hover:text-white text-xs font-semibold transition-colors duration-150"
            >
              <span>{t("Cook", "রান্না")}</span>
              <ArrowRight size={12} weight="bold" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
