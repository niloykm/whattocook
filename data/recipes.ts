import { Recipe, Ingredient, ScoredRecipe, FilterParams } from "@/types/culinary";
import catalogData from "./recipes-catalog.json";

export const RECIPES: Recipe[] = catalogData as unknown as Recipe[];

export const HERO_FEAST_IMAGE =
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=85";

// Expanded synonym map for accurate culinary matching across 230+ recipes
const INGREDIENT_SYNONYMS: Record<string, string[]> = {
  egg: ["dim", "deem", "anda", "eggs", "egg yolk", "egg white"],
  chicken: ["murgi", "murghi", "morog", "chicken breast", "chicken thigh", "drumstick", "poultry"],
  beef: ["gorur mangsho", "steak", "sirloin", "brisket", "minced beef", "beef chuck"],
  mutton: ["lamb", "goat", "khashi", "khasi"],
  potato: ["aloo", "alu", "potatoes", "sweet potato"],
  rice: ["bhat", "chaal", "chal", "chinigura", "basmati", "polao", "jasmine", "risotto"],
  lentils: ["dal", "daal", "dhal", "lentil", "moong", "masoor", "chickpeas", "chana", "chhola", "dabli"],
  chickpeas: ["chana", "chhola", "garbanzo", "dabli"],
  onion: ["peyaj", "piaz", "piyaj", "onions", "shallot", "shallots", "scallion", "spring onion"],
  garlic: ["roshun", "rosun"],
  ginger: ["ada"],
  tomato: ["tomatoes", "passata", "marinara"],
  fish: ["mach", "maach", "ilish", "hilsa", "rui", "rohu", "pabda", "koi", "chitol", "salmon", "cod", "tuna", "mackerel", "fish fillet", "shutki"],
  shrimp: ["prawn", "prawns", "chingri", "golda", "bagda"],
  paneer: ["cheese", "cottage cheese", "feta", "mozzarella", "parmesan", "cheddar", "ricotta", "halloumi"],
  tofu: ["soybean curd"],
  pasta: ["noodles", "spaghetti", "macaroni", "penne", "fusilli", "fettuccine", "lasagne", "tagliatelle", "linguine", "vermicelli", "ramen", "udon"],
  spinach: ["palong", "palong shak", "lal shak", "kale", "chard"],
  mushroom: ["mushrooms", "shiitake", "cremini", "portobello"],
  eggplant: ["begun", "aubergine", "brinjal"],
  chili: ["mirch", "morich", "green chili", "red chili", "chili flakes", "paprika", "cayenne", "jalapeno"],
  butter: ["makhan", "ghee"],
  ghee: ["clarified butter", "butter"],
  mustard: ["shorshe", "sorisa", "mustard seed", "mustard paste"],
  "mustard oil": ["mustard", "shorshe", "sorisa"],
  flour: ["atta", "maida", "moyda", "besan", "rice flour", "plain flour", "bread flour"],
  cumin: ["jeera", "jira"],
  turmeric: ["holud", "haldi"],
  "soy sauce": ["soy", "soya sauce", "tamari"],
  lemon: ["lebu", "lime"],
  yogurt: ["dahi", "tok doi", "doi", "curd", "yoghurt"],
  "coconut milk": ["coconut cream"],
  milk: ["cream", "heavy cream", "double cream"],
  coriander: ["cilantro", "dhonepata"],
};

export function normalizeIngredient(str: string): string {
  if (!str) return "";

  return str
    .toLowerCase()
    .trim()
    .replace(/[.,()\[\]"']/g, "")
    .replace(/–|—/g, "-")
    .replace(/\s+/g, " ");
}

export function areIngredientsMatching(pantryItem: string, recipeIngredient: string): boolean {
  const pNorm = normalizeIngredient(pantryItem);
  const rNorm = normalizeIngredient(recipeIngredient);
  if (!pNorm || !rNorm) return false;

  if (pNorm === rNorm || pNorm.includes(rNorm) || rNorm.includes(pNorm)) {
    return true;
  }

  for (const [key, aliases] of Object.entries(INGREDIENT_SYNONYMS)) {
    const keyMatchesPantry =
      pNorm === key || pNorm.includes(key) || aliases.some((a) => pNorm.includes(a));
    const keyMatchesRecipe =
      rNorm === key || rNorm.includes(key) || aliases.some((a) => rNorm.includes(a));
    if (keyMatchesPantry && keyMatchesRecipe) {
      return true;
    }
  }

  return false;
}

export function scoreRecipeByPantry(recipe: Recipe, pantry: string[]): ScoredRecipe {
  const normPantry = pantry.map((item) => item.trim()).filter(Boolean);
  const matchedIngredients: string[] = [];
  const missingIngredients: Ingredient[] = [];
  const missingSubstitutions: { missing: string; substitute: string; reason: string }[] = [];

  recipe.ingredients.forEach((ing) => {
    const isMatched = normPantry.some(
      (p) =>
        areIngredientsMatching(p, ing.name_en) ||
        areIngredientsMatching(p, ing.name)
    );

    if (isMatched) {
      matchedIngredients.push(ing.name_en);
    } else {
      missingIngredients.push(ing);

      if (recipe.substitutions) {
        const sub = recipe.substitutions.find((s) =>
          areIngredientsMatching(s.ingredient, ing.name_en)
        );
        if (sub) {
          missingSubstitutions.push({
            missing: ing.name_en,
            substitute: sub.substitute,
            reason: sub.reason,
          });
        }
      }
    }
  });

  const totalIngredients = recipe.ingredients.length;
  const matchedCount = matchedIngredients.length;
  const missingCount = missingIngredients.length;
  const matchPercent =
    totalIngredients > 0 ? Math.round((matchedCount / totalIngredients) * 100) / 100 : 0;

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
}

export function filterAndRankRecipes(recipes: Recipe[], params: FilterParams): ScoredRecipe[] {
  const { mode, searchQuery, selectedPantry, maxCookTime } = params;

  const scored = recipes.map((recipe) => scoreRecipeByPantry(recipe, selectedPantry));

  const filtered = scored.filter((item) => {
    const r = item.recipe;

    if (searchQuery && searchQuery.trim()) {
      const q = normalizeIngredient(searchQuery);
      const matches =
        normalizeIngredient(r.title_en).includes(q) ||
        normalizeIngredient(r.cuisine).includes(q) ||
        normalizeIngredient(r.category).includes(q) ||
        r.tags.some((t) => normalizeIngredient(t).includes(q)) ||
        r.ingredients.some(
          (ing) =>
            normalizeIngredient(ing.name_en).includes(q) ||
            normalizeIngredient(ing.name).includes(q)
        );
      if (!matches) return false;
    }

    if (maxCookTime && r.prep_time + r.cook_time > maxCookTime) {
      return false;
    }

    if (mode === "quick-20") {
      const totalTime = r.prep_time + r.cook_time;
      if (totalTime > 25 && !r.tags.includes("Under 20 Min")) {
        return false;
      }
    } else if (mode === "one-pot") {
      const isOnePot = r.tags.includes("One-Pot") || r.tags.includes("One-Pan");
      if (!isOnePot) return false;
    } else if (mode === "comfort-desi") {
      const isDesi =
        ["Bangladeshi", "Indian", "Bengali"].includes(r.cuisine) ||
        r.tags.includes("Desi");
      if (!isDesi) return false;
    } else if (mode === "high-protein") {
      if (r.macros.protein < 22 && !r.tags.includes("High Protein")) {
        return false;
      }
    }

    return true;
  });

  if (selectedPantry.length > 0) {
    filtered.sort((a, b) => {
      if (a.matchPercent === 1 && b.matchPercent !== 1) return -1;
      if (b.matchPercent === 1 && a.matchPercent !== 1) return 1;
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      if (b.matchedCount !== a.matchedCount) return b.matchedCount - a.matchedCount;
      if (a.missingCount !== b.missingCount) return a.missingCount - b.missingCount;
      return a.recipe.prep_time + a.recipe.cook_time - (b.recipe.prep_time + b.recipe.cook_time);
    });
  } else if (mode === "quick-20") {
    filtered.sort(
      (a, b) => a.recipe.prep_time + a.recipe.cook_time - (b.recipe.prep_time + b.recipe.cook_time)
    );
  } else if (mode === "high-protein") {
    filtered.sort((a, b) => b.recipe.macros.protein - a.recipe.macros.protein);
  } else {
    filtered.sort((a, b) => a.recipe.id - b.recipe.id);
  }

  return filtered;
}

export interface PantryCategoryGroup {
  category: "Proteins" | "Pantry Staples" | "Seasoning / Oils";
  items: {
    id: string;
    name_en: string;
  }[];
}

export const FEATURED_PANTRY_CATEGORIES: PantryCategoryGroup[] = [
  {
    category: "Proteins",
    items: [
      { id: "Egg", name_en: "Eggs" },
      { id: "Chicken", name_en: "Chicken" },
      { id: "Beef", name_en: "Beef" },
      { id: "Lentils", name_en: "Lentils (Dal)" },
      { id: "Paneer", name_en: "Paneer / Cheese" },
      { id: "Fish", name_en: "Fish" },
      { id: "Shrimp", name_en: "Shrimp / Prawns" },
    ],
  },
  {
    category: "Pantry Staples",
    items: [
      { id: "Rice", name_en: "Rice" },
      { id: "Pasta", name_en: "Pasta / Noodles" },
      { id: "Potato", name_en: "Potatoes" },
      { id: "Onion", name_en: "Onion" },
      { id: "Garlic", name_en: "Garlic" },
      { id: "Tomato", name_en: "Tomato" },
      { id: "Spinach", name_en: "Spinach / Greens" },
      { id: "Flour", name_en: "Flour (Atta/Maida)" },
    ],
  },
  {
    category: "Seasoning / Oils",
    items: [
      { id: "Chili", name_en: "Chili" },
      { id: "Cumin", name_en: "Cumin" },
      { id: "Mustard Oil", name_en: "Mustard Oil" },
      { id: "Ghee", name_en: "Ghee / Butter" },
      { id: "Yogurt", name_en: "Yogurt" },
      { id: "Soy Sauce", name_en: "Soy Sauce" },
      { id: "Lemon", name_en: "Lemon / Lime" },
    ],
  },
];
