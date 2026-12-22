import { Recipe, Ingredient, ScoredRecipe, FilterParams } from "@/types/culinary";
import catalogData from "./recipes-catalog.json";

export const RECIPES: Recipe[] = catalogData as unknown as Recipe[];

export const HERO_FEAST_IMAGE =
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=85";

// Expanded synonym map for accurate bilingual culinary matching across 230+ recipes
const INGREDIENT_SYNONYMS: Record<string, string[]> = {
  egg: ["dim", "deem", "anda", "eggs", "egg yolk", "egg white", "ডিম"],
  chicken: ["murgi", "murghi", "morog", "chicken breast", "chicken thigh", "drumstick", "poultry", "চিকেন", "মুরগি"],
  beef: ["gorur mangsho", "steak", "sirloin", "brisket", "minced beef", "beef chuck", "গরুর মাংস"],
  mutton: ["lamb", "goat", "khashi", "khasi", "খাসির মাংস", "খাসি"],
  potato: ["aloo", "alu", "potatoes", "sweet potato", "আলু"],
  rice: ["bhat", "chaal", "chal", "chinigura", "basmati", "polao", "jasmine", "risotto", "ভাত", "চাল"],
  lentils: ["dal", "daal", "dhal", "lentil", "moong", "masoor", "chickpeas", "chana", "chhola", "dabli", "মুসুর ডাল", "মুগ ডাল", "ডাল", "ছোলা"],
  chickpeas: ["chana", "chhola", "garbanzo", "dabli", "ছোলা", "ডাবলি"],
  onion: ["peyaj", "piaz", "piyaj", "onions", "shallot", "shallots", "scallion", "spring onion", "পেঁয়াজ"],
  garlic: ["roshun", "rosun", "রসুন"],
  ginger: ["ada", "আদা"],
  tomato: ["tomatoes", "passata", "marinara", "টমেটো"],
  fish: ["mach", "maach", "ilish", "hilsa", "rui", "rohu", "pabda", "koi", "chitol", "salmon", "cod", "tuna", "mackerel", "fish fillet", "shutki", "মাছ", "ইলিশ", "রুই"],
  shrimp: ["prawn", "prawns", "chingri", "golda", "bagda", "চিংড়ি"],
  paneer: ["cheese", "cottage cheese", "feta", "mozzarella", "parmesan", "cheddar", "ricotta", "halloumi", "পনির", "চিজ"],
  tofu: ["soybean curd", "টোফু"],
  pasta: ["noodles", "spaghetti", "macaroni", "penne", "fusilli", "fettuccine", "lasagne", "tagliatelle", "linguine", "vermicelli", "ramen", "udon", "পাস্তা", "নুডুলস"],
  spinach: ["palong", "palong shak", "lal shak", "kale", "chard", "পালং শাক", "শাক"],
  mushroom: ["mushrooms", "shiitake", "cremini", "portobello", "মাশরুম"],
  eggplant: ["begun", "aubergine", "brinjal", "বেগুন"],
  chili: ["mirch", "morich", "green chili", "red chili", "chili flakes", "paprika", "cayenne", "jalapeno", "কাঁচা মরিচ", "মরিচ"],
  butter: ["makhan", "ghee", "মাখন", "ঘি"],
  ghee: ["clarified butter", "butter", "ঘি", "মাখন"],
  mustard: ["shorshe", "sorisa", "mustard seed", "mustard paste", "সরিষা", "সর্ষে"],
  "mustard oil": ["mustard", "shorshe", "sorisa", "সরিষার তেল"],
  flour: ["atta", "maida", "moyda", "besan", "rice flour", "plain flour", "bread flour", "ময়দা", "আটা", "বেসন"],
  cumin: ["jeera", "jira", "জিরা"],
  turmeric: ["holud", "haldi", "হলুদ"],
  "soy sauce": ["soy", "soya sauce", "tamari", "সয়া সস"],
  lemon: ["lebu", "lime", "লেবু"],
  yogurt: ["dahi", "tok doi", "doi", "curd", "yoghurt", "টক দই", "দই"],
  "coconut milk": ["coconut cream", "নারকেল দুধ", "নারকেল"],
  milk: ["cream", "heavy cream", "double cream", "দুধ"],
  coriander: ["cilantro", "dhonepata", "ধনেপাতা"],
};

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
        areIngredientsMatching(p, ing.name_bn) ||
        areIngredientsMatching(p, ing.name.en) ||
        areIngredientsMatching(p, ing.name.bn)
    );

    if (isMatched) {
      matchedIngredients.push(ing.name_en);
    } else {
      missingIngredients.push(ing);

      if (recipe.substitutions) {
        const sub = recipe.substitutions.find(
          (s) =>
            areIngredientsMatching(s.ingredient.en, ing.name_en) ||
            areIngredientsMatching(s.ingredient.bn, ing.name_bn)
        );
        if (sub) {
          missingSubstitutions.push({
            missing: ing.name_en,
            substitute: sub.substitute.en,
            reason: sub.reason.en,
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
        normalizeIngredient(r.title_bn).includes(q) ||
        normalizeIngredient(r.cuisine).includes(q) ||
        normalizeIngredient(r.category).includes(q) ||
        r.tags.some((t) => normalizeIngredient(t).includes(q)) ||
        r.ingredients.some(
          (ing) =>
            normalizeIngredient(ing.name_en).includes(q) ||
            normalizeIngredient(ing.name_bn).includes(q) ||
            normalizeIngredient(ing.name.en).includes(q)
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
    // Keep curated balanced interleaving from recipes-catalog.json
    filtered.sort((a, b) => a.recipe.id - b.recipe.id);
  }

  return filtered;
}

export type PantryIconKey =
  | "egg"
  | "chicken"
  | "beef"
  | "lentils"
  | "paneer"
  | "fish"
  | "shrimp"
  | "rice"
  | "pasta"
  | "potato"
  | "onion"
  | "garlic"
  | "tomato"
  | "flour"
  | "spinach"
  | "soy-sauce"
  | "chili"
  | "cumin"
  | "mustard-oil"
  | "ghee"
  | "yogurt"
  | "lemon";

export interface PantryCategoryGroup {
  category: "Proteins" | "Pantry Staples" | "Seasoning / Oils";
  category_bn: string;
  items: {
    id: string;
    name_en: string;
    name_bn: string;
    iconKey: PantryIconKey;
  }[];
}

export const FEATURED_PANTRY_CATEGORIES: PantryCategoryGroup[] = [
  {
    category: "Proteins",
    category_bn: "প্রোটিন",
    items: [
      { id: "Egg", name_en: "Eggs", name_bn: "ডিম", iconKey: "egg" },
      { id: "Chicken", name_en: "Chicken", name_bn: "চিকেন", iconKey: "chicken" },
      { id: "Beef", name_en: "Beef", name_bn: "গরুর মাংস", iconKey: "beef" },
      { id: "Lentils", name_en: "Lentils (Dal)", name_bn: "ডাল", iconKey: "lentils" },
      { id: "Paneer", name_en: "Paneer / Cheese", name_bn: "পনির / চিজ", iconKey: "paneer" },
      { id: "Fish", name_en: "Fish", name_bn: "মাছ", iconKey: "fish" },
      { id: "Shrimp", name_en: "Shrimp / Prawns", name_bn: "চিংড়ি", iconKey: "shrimp" },
    ],
  },
  {
    category: "Pantry Staples",
    category_bn: "প্যান্ট্রি উপাদান",
    items: [
      { id: "Rice", name_en: "Rice", name_bn: "চাল", iconKey: "rice" },
      { id: "Pasta", name_en: "Pasta / Noodles", name_bn: "পাস্তা / নুডুলস", iconKey: "pasta" },
      { id: "Potato", name_en: "Potatoes", name_bn: "আলু", iconKey: "potato" },
      { id: "Onion", name_en: "Onion", name_bn: "পেঁয়াজ", iconKey: "onion" },
      { id: "Garlic", name_en: "Garlic", name_bn: "রসুন", iconKey: "garlic" },
      { id: "Tomato", name_en: "Tomato", name_bn: "টমেটো", iconKey: "tomato" },
      { id: "Spinach", name_en: "Spinach / Greens", name_bn: "পালং শাক", iconKey: "spinach" },
      { id: "Flour", name_en: "Flour (Atta/Maida)", name_bn: "ময়দা / আটা", iconKey: "flour" },
    ],
  },
  {
    category: "Seasoning / Oils",
    category_bn: "মসলা ও তেল",
    items: [
      { id: "Chili", name_en: "Chili", name_bn: "মরিচ", iconKey: "chili" },
      { id: "Cumin", name_en: "Cumin", name_bn: "জিরা", iconKey: "cumin" },
      { id: "Mustard Oil", name_en: "Mustard Oil", name_bn: "সরিষার তেল", iconKey: "mustard-oil" },
      { id: "Ghee", name_en: "Ghee / Butter", name_bn: "ঘি / মাখন", iconKey: "ghee" },
      { id: "Yogurt", name_en: "Yogurt", name_bn: "টক দই", iconKey: "yogurt" },
      { id: "Soy Sauce", name_en: "Soy Sauce", name_bn: "সয়া সস", iconKey: "soy-sauce" },
      { id: "Lemon", name_en: "Lemon / Lime", name_bn: "লেবু", iconKey: "lemon" },
    ],
  },
];
