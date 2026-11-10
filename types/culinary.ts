export interface BilingualText {
  en: string;
  bn: string;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Ingredient {
  name: BilingualText;
  name_en: string;
  name_bn: string;
  quantity: number;
  unit_en: string;
  unit_bn: string;
  category?: "protein" | "staple" | "vegetable" | "seasoning" | "dairy" | "other";
  notes?: BilingualText;
  essential?: boolean;
}

export interface Step {
  step_number: number;
  instruction: BilingualText;
  instruction_en: string;
  instruction_bn: string;
  timerMinutes?: number;
  tip?: BilingualText;
}

export interface Substitution {
  ingredient: BilingualText;
  substitute: BilingualText;
  reason: BilingualText;
}

export type CookingDifficulty = "Easy" | "Medium" | "Hard";

export interface Recipe {
  id: number;
  slug: string;
  title: BilingualText;
  title_en: string;
  title_bn: string;
  description: BilingualText;
  image: string;
  cuisine: string;
  category: string;
  foodCategory: string;
  difficulty: CookingDifficulty;
  prep_time: number; // minutes
  cook_time: number; // minutes
  servings: number;
  spiceLevel?: BilingualText;
  macros: NutritionInfo;
  ingredients: Ingredient[];
  steps: Step[];
  substitutions?: Substitution[];
  tags: string[];
  createdAt: string;
}

export interface PantryState {
  selectedIngredients: string[];
}

export type DecisionMode =
  | "pantry-match"
  | "quick-20"
  | "one-pot"
  | "comfort-desi"
  | "high-protein";

export interface FilterParams {
  mode: DecisionMode;
  searchQuery: string;
  selectedPantry: string[];
  maxCookTime?: number;
  difficulty?: CookingDifficulty;
  cuisine?: string;
}

export interface ScoredRecipe {
  recipe: Recipe;
  matchPercent: number; // 0 to 1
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
