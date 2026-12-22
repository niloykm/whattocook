import { Recipe, Ingredient } from "@/types/culinary";
import { RECIPES, normalizeIngredient, scoreRecipeByPantry } from "./recipes";

export * from "./recipes";

// Single source of truth alias for backwards compatibility across API/components
export const SEED_RECIPES: Recipe[] = RECIPES;
export type SeedRecipe = Recipe;

export interface PantryMatchResult {
  recipe: Recipe;
  matchPercent: number;
  matchedCount: number;
  totalIngredients: number;
  missingCount: number;
  matchedIngredients: string[];
  missingIngredients: Ingredient[];
  missingSubstitutions: {
    missing: string;
    substitute: string;
    reason: string;
  }[];
}

export function matchRecipesByPantry(
  pantry: string[],
  recipes: Recipe[] = RECIPES
): PantryMatchResult[] {
  const normPantry = pantry.map((item) => item.trim()).filter(Boolean);
  if (normPantry.length === 0) return [];

  const results: PantryMatchResult[] = recipes.map((recipe) => {
    const scored = scoreRecipeByPantry(recipe, normPantry);
    return {
      recipe: scored.recipe,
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
      if (a.matchPercent === 1 && b.matchPercent !== 1) return -1;
      if (b.matchPercent === 1 && a.matchPercent !== 1) return 1;
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      return a.missingCount - b.missingCount;
    });
}

export function getAllSeedRecipes(): Recipe[] {
  return RECIPES;
}

export function getSeedRecipeBySlug(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function getSeedCategories() {
  const categoryCounts = new Map<string, number>();

  RECIPES.forEach((recipe) => {
    if (recipe.category) {
      categoryCounts.set(recipe.category, (categoryCounts.get(recipe.category) || 0) + 1);
    }
  });

  return Array.from(categoryCounts.entries())
    .map(([name, count]) => ({
      name,
      count,
      type: "category" as const,
    }))
    .sort((a, b) => b.count - a.count);
}

export interface FacetItem {
  name: string;
  count: number;
}

export interface CatalogFacets {
  total: number;
  categories: FacetItem[];
  cuisines: FacetItem[];
  dietary: FacetItem[];
  prepTimes: { id: string; label_en: string; label_bn: string; maxMinutes: number | null; count: number }[];
}

export const DIETARY_FILTERS = ["Vegetarian", "High Protein", "Gluten-Free", "Desi", "One-Pot"] as const;

export function getCatalogFacetStats(recipes: Recipe[] = RECIPES): CatalogFacets {
  const catMap = new Map<string, number>();
  const cuisineMap = new Map<string, number>();
  const dietaryMap = new Map<string, number>();

  for (const r of recipes) {
    if (r.category) catMap.set(r.category, (catMap.get(r.category) || 0) + 1);
    if (r.cuisine) cuisineMap.set(r.cuisine, (cuisineMap.get(r.cuisine) || 0) + 1);
    for (const d of DIETARY_FILTERS) {
      if (d === "High Protein" ? r.macros.protein >= 22 || r.tags.includes(d) : r.tags.includes(d)) {
        dietaryMap.set(d, (dietaryMap.get(d) || 0) + 1);
      }
    }
  }

  const totalTime = (r: Recipe) => (r.prep_time || 0) + (r.cook_time || 0);

  return {
    total: recipes.length,
    categories: Array.from(catMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    cuisines: Array.from(cuisineMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    dietary: DIETARY_FILTERS.map((name) => ({
      name,
      count: dietaryMap.get(name) || 0,
    })).filter((d) => d.count > 0),
    prepTimes: [
      { id: "any", label_en: "Any time", label_bn: "যেকোনো সময়", maxMinutes: null, count: recipes.length },
      { id: "20", label_en: "Under 20m", label_bn: "২০ মিনিটের কম", maxMinutes: 20, count: recipes.filter((r) => totalTime(r) <= 20).length },
      { id: "35", label_en: "Under 35m", label_bn: "৩৫ মিনিটের কম", maxMinutes: 35, count: recipes.filter((r) => totalTime(r) <= 35).length },
      { id: "60", label_en: "Under 60m", label_bn: "৬০ মিনিটের কম", maxMinutes: 60, count: recipes.filter((r) => totalTime(r) <= 60).length },
    ],
  };
}

export function getCatalogIngredientsList() {
  const seen = new Map<string, { id: number; name_en: string; name_bn: string }>();
  let id = 1;
  for (const r of RECIPES) {
    for (const ing of r.ingredients) {
      const key = normalizeIngredient(ing.name_en);
      if (!key || seen.has(key)) continue;
      seen.set(key, { id: id++, name_en: ing.name_en, name_bn: ing.name_bn || ing.name_en });
    }
  }
  return Array.from(seen.values()).sort((a, b) => a.name_en.localeCompare(b.name_en));
}
