import { RECIPES, normalizeIngredient } from "@/data/recipes";
import type { Recipe as CulinaryRecipe } from "@/types/culinary";

export type SimpleRecipe = {
  id: string;
  slug: string;
  youtubeUrl: string;
  thumbnail: string;
  title: { en: string; bn: string };
  ingredients: { en: string[]; bn: string[] };
  instructions: { en: string; bn: string };
};

export type MatchResult = {
  recipe: SimpleRecipe;
  have: number;
  need: number;
  missing: string[];
  matchPercent: number;
};

function toSimple(r: CulinaryRecipe): SimpleRecipe {
  return {
    id: String(r.id),
    slug: r.slug,
    youtubeUrl: "",
    thumbnail: r.image,
    title: r.title,
    ingredients: {
      en: r.ingredients.map((i) => i.name_en),
      bn: r.ingredients.map((i) => i.name_bn),
    },
    instructions: {
      en: r.steps.map((s) => s.instruction_en).join("\n"),
      bn: r.steps.map((s) => s.instruction_bn).join("\n"),
    },
  };
}

export const allRecipes: SimpleRecipe[] = RECIPES.map(toSimple);

export function matchRecipesClient(
  selectedIngredients: string[],
  locale: "en" | "bn" = "en"
) {
  const pantry = new Set(selectedIngredients.filter(Boolean).map(normalizeIngredient));

  const results: MatchResult[] = allRecipes.map((r) => {
    const ingredients = r.ingredients[locale] || [];
    let have = 0;
    const missing: string[] = [];

    for (const ing of ingredients) {
      if (pantry.has(normalizeIngredient(ing))) have++;
      else missing.push(ing);
    }

    const need = missing.length;
    const matchPercent =
      ingredients.length === 0 ? 0 : Math.round((have / ingredients.length) * 100);

    return { recipe: r, have, need, missing, matchPercent };
  });

  results.sort((a, b) => {
    if (b.matchPercent === a.matchPercent) return a.need - b.need;
    return b.matchPercent - a.matchPercent;
  });

  return results;
}
