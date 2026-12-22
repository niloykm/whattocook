export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Ingredient {
  name: string;
  name_en: string;
  quantity: number;
  unit_en: string;
  category?: "protein" | "staple" | "vegetable" | "seasoning" | "dairy" | "other";
  notes?: string;
  essential?: boolean;
}

export interface Step {
  step_number: number;
  instruction: string;
  instruction_en: string;
  timerMinutes?: number;
  tip?: string;
}

export interface Substitution {
  ingredient: string;
  substitute: string;
  reason: string;
}

export type CookingDifficulty = "Easy" | "Medium" | "Hard";

export interface Recipe {
  id: number;
  slug: string;
  title: string;
  title_en: string;
  description: string;
  image: string;
  cuisine: string;
  category: string;
  foodCategory: string;
  difficulty: CookingDifficulty;
  prep_time: number; // minutes
  cook_time: number; // minutes
  servings: number;
  spiceLevel?: string;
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
