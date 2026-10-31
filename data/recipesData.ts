import { SEED_RECIPES, SeedRecipe, SeedIngredient } from "./recipesSeedData";

export * from "./recipesSeedData";

export interface PantryMatchResult {
  recipe: SeedRecipe;
  matchPercent: number; // 0 to 1
  matchedCount: number;
  totalIngredients: number;
  missingCount: number;
  matchedIngredients: string[];
  missingIngredients: SeedIngredient[];
  missingSubstitutions: {
    missing: string;
    substitute: string;
    reason: string;
  }[];
}

export function normalizeIngredient(str: string): string {
  if (!str) return "";
  const banglaDigits = "০১২৩৪৫৬৭৮৯";
  const latinDigits = "0123456789";

  let out = str
    .toLowerCase()
    .trim()
    .replace(/[.,()\[\]"']/g, "")
    .replace(/–|—/g, "-")
    .replace(/\s+/g, " ");

  out = out
    .split("")
    .map((c) => {
      const idx = banglaDigits.indexOf(c);
      return idx >= 0 ? latinDigits[idx] : c;
    })
    .join("");

  return out;
}

// Synonyms map for smart matching
const INGREDIENT_SYNONYMS: Record<string, string[]> = {
  egg: ["dim", "deem", "anda", "eggs", "ডিম"],
  chicken: ["murgi", "murghi", "morog", "chicken breast", "চিকেন", "মুরগি"],
  potato: ["aloo", "alu", "potatoes", "আলু"],
  rice: ["bhat", "chaal", "chal", "polao rice", "ভাত", "চাল"],
  lentils: ["dal", "daal", "dhal", "lentil", "মুসুর ডাল", "মুগ ডাল", "ডাল"],
  onion: ["peyaj", "piaz", "piyaj", "onions", "পেঁয়াজ"],
  garlic: ["roshun", "rosun", "রসুন"],
  ginger: ["ada", "আদা"],
  tomato: ["tomatoes", "টমেটো"],
  fish: ["mach", "maach", "ilish", "fish fillet", "মাছ"],
  paneer: ["cheese", "cottage cheese", "tofu", "পনির"],
  pasta: ["noodles", "spaghetti", "macaroni", "পাস্তা"],
  spinach: ["palong", "palong shak", "পালং শাক"],
  beef: ["gorur mangsho", "meat", "গরুর মাংস"],
  mushroom: ["mushrooms", "মাশরুম"],
  chili: ["mirch", "morich", "green chili", "কাঁচা মরিচ", "মরিচ"],
  butter: ["makhan", "ghee", "মাখন", "ঘি"],
  mustard: ["shorshe", "sorisa", "সরিষা", "সর্ষে"],
};

export function areIngredientsMatching(pantryItem: string, recipeIngredient: string): boolean {
  const pNorm = normalizeIngredient(pantryItem);
  const rNorm = normalizeIngredient(recipeIngredient);

  if (pNorm === rNorm || pNorm.includes(rNorm) || rNorm.includes(pNorm)) {
    return true;
  }

  // Check synonym matching
  for (const [key, aliases] of Object.entries(INGREDIENT_SYNONYMS)) {
    const keyMatchesPantry = pNorm === key || pNorm.includes(key) || aliases.some((a) => pNorm.includes(a));
    const keyMatchesRecipe = rNorm === key || rNorm.includes(key) || aliases.some((a) => rNorm.includes(a));
    if (keyMatchesPantry && keyMatchesRecipe) {
      return true;
    }
  }

  return false;
}

export function matchRecipesByPantry(
  pantry: string[],
  recipes: SeedRecipe[] = SEED_RECIPES
): PantryMatchResult[] {
  const normPantry = pantry.map((item) => item.trim()).filter(Boolean);
  if (normPantry.length === 0) return [];

  const results: PantryMatchResult[] = recipes.map((recipe) => {
    const matchedIngredients: string[] = [];
    const missingIngredients: SeedIngredient[] = [];
    const missingSubstitutions: { missing: string; substitute: string; reason: string }[] = [];

    recipe.ingredients.forEach((ing) => {
      const isMatched = normPantry.some(
        (p) =>
          areIngredientsMatching(p, ing.name_en) ||
          areIngredientsMatching(p, ing.name_bn) ||
          areIngredientsMatching(p, ing.name.en) ||
          areIngredientsMatching(p, ing.name.bn)
      );

      if (isMatched) {
        matchedIngredients.push(ing.name_en);
      } else {
        missingIngredients.push(ing);

        // Check if there is an available substitution
        const sub = recipe.substitutions.find(
          (s) =>
            areIngredientsMatching(s.ingredient.en, ing.name_en) ||
            areIngredientsMatching(s.ingredient.bn, ing.name_bn)
        );
        if (sub) {
          missingSubstitutions.push({
            missing: ing.name.en,
            substitute: sub.substitute.en,
            reason: sub.reason.en,
          });
        }
      }
    });

    const totalIngredients = recipe.ingredients.length;
    const matchedCount = matchedIngredients.length;
    const missingCount = missingIngredients.length;
    const matchPercent = Math.round((matchedCount / totalIngredients) * 100) / 100;

    return {
      recipe,
      matchPercent,
      matchedCount,
      totalIngredients,
      missingCount,
      matchedIngredients,
      missingIngredients,
      missingSubstitutions,
    };
  });

  return results
    .filter((r) => r.matchedCount > 0)
    .sort((a, b) => {
      // 100% matches first, then highest percent, then fewest missing
      if (b.matchPercent !== a.matchPercent) {
        return b.matchPercent - a.matchPercent;
      }
      return a.missingCount - b.missingCount;
    });
}

export function getAllSeedRecipes(): SeedRecipe[] {
  return SEED_RECIPES;
}

export function getSeedRecipeBySlug(slug: string): SeedRecipe | undefined {
  return SEED_RECIPES.find((r) => r.slug === slug);
}

export function getSeedCategories() {
  const categoryCounts = new Map<string, number>();

  SEED_RECIPES.forEach((recipe) => {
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
