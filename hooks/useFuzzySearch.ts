import { useMemo, createElement } from "react";
import Fuse, { FuseResultMatch } from "fuse.js";
import {
  normalizePhonetic,
  generatePhoneticVariations,
} from "../lib/phoneticUtils";

export type Ingredient = {
  id: string | number;
  name_en: string;
  img?: string;
  phonetic?: string | string[];
};

type SearchableIngredient = Ingredient & {
  searchableText: string;
  phoneticVariations: string[];
};

function prepareIngredientsForSearch(
  ingredients: Ingredient[]
): SearchableIngredient[] {
  return ingredients.map((ingredient) => {
    const phoneticArray = ingredient.phonetic
      ? Array.isArray(ingredient.phonetic)
        ? ingredient.phonetic
        : [ingredient.phonetic]
      : generatePhoneticVariations(ingredient.name_en);

    const searchableText = [
      ingredient.name_en.toLowerCase(),
      ...phoneticArray.map((p) => p.toLowerCase()),
    ].join(" ");

    return {
      ...ingredient,
      searchableText,
      phoneticVariations: phoneticArray.map((p) => p.toLowerCase()),
    };
  });
}

export function useFuzzyIngredientSearch(
  ingredients: Ingredient[],
  query: string,
  options?: {
    limit?: number;
    threshold?: number;
  }
) {
  const { limit = 8, threshold = 0.35 } = options || {};

  const searchableIngredients = useMemo(
    () => prepareIngredientsForSearch(ingredients),
    [ingredients]
  );

  const fuse = useMemo(() => {
    return new Fuse(searchableIngredients, {
      keys: [
        { name: "name_en", weight: 2 },
        { name: "phoneticVariations", weight: 1.5 },
        { name: "searchableText", weight: 1 },
      ],
      threshold,
      ignoreLocation: true,
      findAllMatches: true,
      minMatchCharLength: 2,
      useExtendedSearch: false,
      includeScore: true,
      includeMatches: true,
    });
  }, [searchableIngredients, threshold]);

  const results = useMemo(() => {
    if (!query || query.trim().length < 1) {
      return searchableIngredients.slice(0, limit).map((item) => ({
        ingredient: item as Ingredient,
        score: 0,
        matches: [],
        isClosestGuess: false,
      }));
    }

    const normalizedQuery = normalizePhonetic(query.trim().toLowerCase());
    const fuseResults = fuse.search(normalizedQuery);

    const bestById = new Map<
      string,
      {
        ingredient: Ingredient;
        score: number;
        matches: readonly FuseResultMatch[] | undefined;
      }
    >();

    for (const r of fuseResults) {
      const id = String((r.item as Ingredient).id);
      const existing = bestById.get(id);
      const score = typeof r.score === "number" ? r.score : 0;
      if (!existing || score < existing.score) {
        bestById.set(id, {
          ingredient: r.item as Ingredient,
          score,
          matches: r.matches,
        });
      }
    }

    return Array.from(bestById.values())
      .sort((a, b) => a.score - b.score)
      .slice(0, limit)
      .map((v) => ({
        ingredient: v.ingredient,
        score: v.score,
        matches: v.matches || [],
        isClosestGuess: v.score > 0.3,
      }));
  }, [query, fuse, searchableIngredients, limit]);

  return results;
}

export function highlightMatch(
  text: string,
  matches: readonly FuseResultMatch[]
): React.ReactNode {
  if (!matches || matches.length === 0) {
    return text;
  }

  const match = matches.find((m) => {
    const value = typeof m.value === "string" ? m.value : "";
    return (
      value.toLowerCase().includes(text.toLowerCase()) ||
      text.toLowerCase().includes(value.toLowerCase())
    );
  });

  if (!match || !match.indices || match.indices.length === 0) {
    return text;
  }

  const indices = match.indices[0];
  const start = indices[0];
  const end = indices[1] + 1;

  const before = text.slice(0, start);
  const highlighted = text.slice(start, end);
  const after = text.slice(end);

  return createElement(
    "span",
    { key: text },
    before,
    createElement(
      "span",
      {
        className: "bg-red-100 text-red-600 font-black rounded px-0.5",
        key: "highlight",
      },
      highlighted
    ),
    after
  );
}
