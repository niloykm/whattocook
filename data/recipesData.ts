import { Recipe, ScoredRecipe } from "@/types/culinary";
import { RECIPES, normalizeIngredient, areIngredientsMatching, scoreRecipeByPantry } from "./recipes";
import { SeedRecipe } from "./recipesSeedData";

export * from "./recipesSeedData";
export * from "./recipes";

export interface PantryMatchResult {
  recipe: SeedRecipe;
  matchPercent: number; // 0 to 1
  matchedCount: number;
  totalIngredients: number;
  missingCount: number;
  matchedIngredients: string[];
  missingIngredients: any[];
  missingSubstitutions: {
    missing: string;
    substitute: string;
    reason: string;
  }[];
}

export function matchRecipesByPantry(
  pantry: string[],
  recipes: any[] = RECIPES
): PantryMatchResult[] {
  const normPantry = pantry.map((item) => item.trim()).filter(Boolean);
  if (normPantry.length === 0) return [];

  const results: PantryMatchResult[] = recipes.map((recipe) => {
    const scored = scoreRecipeByPantry(recipe, normPantry);
    return {
      recipe: scored.recipe as any,
      matchPercent: scored.matchPercent,
      matchedCount: scored.matchedCount,
      totalIngredients: scored.totalIngredients,
      missingCount: scored.missingCount,
      matchedIngredients: scored.matchedIngredients,
      missingIngredients: scored.missingIngredients,
      missingSubstitutions: scored.missingSubstitutions,
    };
  });

  return results
    .filter((r) => r.matchedCount > 0)
    .sort((a, b) => {
      // 100% matches first, then highest percent, then fewest missing
      if (a.matchPercent === 1 && b.matchPercent !== 1) return -1;
      if (b.matchPercent === 1 && a.matchPercent !== 1) return 1;
      if (b.matchPercent !== a.matchPercent) {
        return b.matchPercent - a.matchPercent;
      }
      return a.missingCount - b.missingCount;
    });
}

export function getAllSeedRecipes(): any[] {
  return RECIPES;
}

export function getSeedRecipeBySlug(slug: string): any | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function getSeedCategories() {
  const categoryCounts = new Map<string, number>();

  RECIPES.forEach((recipe) => {
    const cat = recipe.category;
    categoryCounts.set(cat, (categoryCounts.get(cat) || 0) + 1);

    if (recipe.foodCategory && recipe.foodCategory !== cat) {
      categoryCounts.set(recipe.foodCategory, (categoryCounts.get(recipe.foodCategory) || 0) + 1);
    }
  });

  const categories = Array.from(categoryCounts.entries()).map(([name, count]) => ({
    name,
    count,
    type: "category" as const,
  }));

  return categories.sort((a, b) => b.count - a.count);
}
