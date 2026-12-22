import { RECIPES, normalizeIngredient } from "@/data/recipes";
import type { Recipe as CulinaryRecipe } from "@/types/culinary";

export type SimpleRecipe = {
  id: string;
  slug: string;
  youtubeUrl: string;
  thumbnail: string;
  title: string;
  ingredients: string[];
  instructions: string;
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
    ingredients: r.ingredients.map((i) => i.name_en),
    instructions: r.steps.map((s) => s.instruction_en).join("\n"),
  };
}

export const allRecipes: SimpleRecipe[] = RECIPES.map(toSimple);

export function matchRecipesClient(selectedIngredients: string[]) {
  const pantry = new Set(selectedIngredients.filter(Boolean).map(normalizeIngredient));

  const results: MatchResult[] = allRecipes.map((r) => {
    const ingredients = r.ingredients || [];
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
