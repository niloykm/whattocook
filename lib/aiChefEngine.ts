export interface GeneratedRecipe {
  id: string;
  title: string;
  title_en: string;
  tagline: string;
  cuisine: string;
  category: string;
  diet: string;
  prepTime: number; // minutes
  cookTime: number; // minutes
  totalTime: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  spiceLevel: string;
  macros: {
    calories: number; // per serving
    protein: number; // per serving (g)
    carbs: number; // per serving (g)
    fats: number; // per serving (g)
  };
  ingredients: {
    name: string;
    quantity: number;
    unit: string;
    notes?: string;
  }[];
  steps: {
    step_number: number;
    instruction: string;
    timerMinutes?: number;
    tip?: string;
  }[];
  substitutions: {
    ingredient: string;
    substitute: string;
    reason: string;
  }[];
  chefTips: string;
  isAiGenerated: boolean;
  createdAt: string;
}

export interface SynthesisParams {
  ingredients: string[];
  diet?: string;
  servings?: number;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tokenMatches(inputs: string[], keywords: string[]): boolean {
  return inputs.some((input) =>
    keywords.some((kw) => {
      const k = kw.toLowerCase();
      // For ASCII words, use strict word-boundary matching so "ice" does not match "rice" or "egg" match "eggplant"
      if (/^[a-z0-9\s-]+$/i.test(k)) {
        const pattern = new RegExp(`(?:^|\\b)${escapeRegExp(k)}(?:s|es)?(?:\\b|$)`, "i");
        return pattern.test(input);
      }
      // For Bangla tokens, match exact or whitespace-delimited token
      const parts = input.split(/[\s,]+/).filter(Boolean);
      return input === k || parts.includes(k);
    })
  );
}

function roundQty(val: number, step = 0.5): number {
  const rounded = Math.round(val / step) * step;
  return Math.max(step, Math.round(rounded * 100) / 100);
}

// Deterministic, realistic culinary synthesis engine
export function synthesizeRecipe(params: SynthesisParams): GeneratedRecipe {
  const { ingredients = [], diet = "High Protein", servings: rawServings = 2 } = params;
  const servings = Math.max(1, Math.min(12, Math.round(rawServings || 2)));
  const scale = servings / 2;
  const rawIngs = ingredients.map((i) => i.trim().toLowerCase()).filter(Boolean);

  const isVegetarian = diet.toLowerCase().includes("vegetarian");
  const isQuick = diet.toLowerCase().includes("quick");
  const isLowCarb = diet.toLowerCase().includes("low carb");

  const hasChicken = !isVegetarian && tokenMatches(rawIngs, ["chicken", "murgi", "murghi", "morog"]);
  const hasBeef = !isVegetarian && tokenMatches(rawIngs, ["beef", "steak", "gorur mangsho", "mutton"]);
  const hasFish = !isVegetarian && tokenMatches(rawIngs, ["fish", "mach", "maach", "ilish", "rui", "salmon", "tilapia"]);
  const hasEgg = !isVegetarian && tokenMatches(rawIngs, ["egg", "dim", "deem", "anda"]);
  const hasRice = tokenMatches(rawIngs, ["rice", "bhat", "chaal", "chal", "polao"]);
  const hasPasta = tokenMatches(rawIngs, ["pasta", "spaghetti", "penne", "fettuccine", "macaroni", "noodle"]);
  const hasPotato = tokenMatches(rawIngs, ["potato", "aloo", "alu"]);
  const hasLentils = tokenMatches(rawIngs, ["lentil", "dal", "daal", "dhal", "moong", "masoor"]);
  const hasPaneer = tokenMatches(rawIngs, ["paneer", "tofu", "cheese", "cottage cheese"]);
  const hasMushroom = tokenMatches(rawIngs, ["mushroom"]);
  const hasGarlic = tokenMatches(rawIngs, ["garlic", "roshun", "rosun"]);
  const hasOnion = tokenMatches(rawIngs, ["onion", "peyaj", "piyaj", "piaz"]);
  const hasTomato = tokenMatches(rawIngs, ["tomato"]);
  const hasChili = tokenMatches(rawIngs, ["chili", "chilli", "morich", "mirch"]);

  let titleEn = "Chef's Artisan Pantry Skillet";
  let taglineEn = "A balanced, flavor-packed dish crafted from your pantry staples.";
  let cuisine = "Bangladeshi";
  let prepTime = 8;
  let cookTime = 12;
  let difficulty: "Easy" | "Medium" | "Hard" = "Easy";
  let spiceEn = "Medium Spice";

  // Per-serving macros
  let baseCalories = 360;
  let baseProtein = 20;
  let baseCarbs = 32;
  let baseFats = 14;

  const generatedIngredients: GeneratedRecipe["ingredients"] = [];
  const steps: GeneratedRecipe["steps"] = [];
  const substitutions: GeneratedRecipe["substitutions"] = [];

  // 1. Pasta archetype
  if (hasPasta && !isLowCarb) {
    cuisine = "Italian";
    difficulty = "Easy";
    spiceEn = "Mild";
    prepTime = 5;
    cookTime = isQuick ? 14 : 16;

    if (hasMushroom) {
      titleEn = "Creamy Garlic Parmesan Mushroom Pasta";
      taglineEn = "Al dente pasta tossed with seared mushrooms, roasted garlic, cream, and parmesan cheese.";
      baseCalories = 510;
      baseProtein = 18;
      baseCarbs = 62;
      baseFats = 21;
    } else {
      titleEn = "15-Minute Aglio e Olio Garlic Pasta";
      taglineEn = "Silky pasta emulsified with golden garlic, olive oil, starchy pasta water, and herbs.";
      baseCalories = 440;
      baseProtein = 13;
      baseCarbs = 64;
      baseFats = 15;
    }

    generatedIngredients.push(
      {
        name: "Pasta (Fettuccine or Penne)",
        quantity: Math.round(180 * scale),
        unit: "grams",
      },
      {
        name: "Water for Boiling (plus 1 tbsp salt)",
        quantity: roundQty(4 * scale, 0.5),
        unit: "cups",
      }
    );

    if (hasMushroom) {
      generatedIngredients.push(
        {
          name: "Sliced Mushrooms",
          quantity: Math.round(150 * scale),
          unit: "grams",
        },
        {
          name: "Heavy Cream",
          quantity: roundQty(0.5 * scale, 0.25),
          unit: "cup",
        },
        {
          name: "Grated Parmesan Cheese",
          quantity: roundQty(0.35 * scale, 0.25),
          unit: "cup",
        }
      );
    }

    generatedIngredients.push(
      {
        name: "Fresh Garlic (Thinly Sliced)",
        quantity: Math.max(2, Math.round(4 * scale)),
        unit: "cloves",
      },
      {
        name: "Olive Oil or Butter",
        quantity: roundQty(2 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Salt & Cracked Black Pepper",
        quantity: roundQty(1 * scale, 0.5),
        unit: "tsp",
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: "Bring generously salted water to a rolling boil over high heat and cook pasta for 9 minutes until al dente. Reserve 1/2 cup starchy pasta water before draining.",
        timerMinutes: 9,
      },
      {
        step_number: 2,
        instruction: hasMushroom
            ? "Warm oil or butter in a wide skillet over medium-high heat. Sear sliced mushrooms undisturbed for 4 minutes until deeply browned, then add sliced garlic for 45 seconds until fragrant."
            : "Warm olive oil in a wide skillet over medium-low heat. Gently sauté sliced garlic for 2 minutes until pale golden and fragrant—do not brown.",
        timerMinutes: hasMushroom ? 4 : 2,
      },
      {
        step_number: 3,
        instruction: hasMushroom
            ? "Pour in heavy cream and 1/4 cup reserved pasta water over medium-low heat. Simmer for 3 minutes until slightly thickened, then fold in drained pasta and parmesan until glossy."
            : "Add drained pasta and 1/3 cup reserved pasta water to the garlic oil over medium heat. Toss vigorously for 2 minutes until the water and oil emulsify into a glossy glaze.",
        timerMinutes: hasMushroom ? 3 : 2,
      },
      {
        step_number: 4,
        instruction: "Remove from heat, season with cracked black pepper and salt to taste, and serve warm immediately.",
      }
    );
  }
  // 2. Beef archetype
  else if (hasBeef) {
    cuisine = "Bangladeshi";
    titleEn = isQuick ? "Quick Garlic Pepper Beef Stir-Fry" : "Deshi Bhuna Beef Masala";
    taglineEn = isQuick
      ? "Thinly sliced tender beef seared hot with garlic, onions, and cracked black pepper."
      : "Rich caramelized onion and warm spice masala slow-braised with tender beef cubes.";
    prepTime = isQuick ? 8 : 12;
    cookTime = isQuick ? 12 : 35;
    difficulty = isQuick ? "Easy" : "Medium";
    baseCalories = 480;
    baseProtein = 42;
    baseCarbs = 10;
    baseFats = 28;

    generatedIngredients.push(
      {
        name: isQuick ? "Beef Strips (Thinly Sliced)" : "Beef Chuck Cubes",
        quantity: Math.round(350 * scale),
        unit: "grams",
      },
      {
        name: "Sliced Onions",
        quantity: roundQty(1 * scale, 0.5),
        unit: "cup",
      },
      {
        name: "Minced Garlic & Ginger",
        quantity: roundQty(1.5 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Cooking Oil",
        quantity: roundQty(2 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Turmeric, Cumin, Coriander & Salt",
        quantity: roundQty(1.5 * scale, 0.5),
        unit: "tsp",
      }
    );

    if (hasChili || cuisine === "Bangladeshi") {
      generatedIngredients.push({
        name: "Green Chilies (Slit)",
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: "pieces",
      });
    }

    if (isQuick) {
      steps.push(
        {
          step_number: 1,
          instruction: "Slice beef thinly across the grain and pat dry with paper towels. Toss with spices and salt so the surface sears cleanly.",
        },
        {
          step_number: 2,
          instruction: "Heat oil in a heavy skillet over high heat until shimmering. Sear beef in a single layer for 3 minutes undisturbed until browned on the edges.",
          timerMinutes: 3,
        },
        {
          step_number: 3,
          instruction: "Add sliced onions, minced garlic, and green chilies. Stir-fry on medium-high heat for 4 minutes until onions soften and beef is cooked through.",
          timerMinutes: 4,
        },
        {
          step_number: 4,
          instruction: "Rest off heat for 2 minutes so juices redistribute, then serve hot.",
          timerMinutes: 2,
        }
      );
    } else {
      generatedIngredients.push({
        name: "Warm Water (for braising)",
        quantity: roundQty(1 * scale, 0.5),
        unit: "cup",
      });
      steps.push(
        {
          step_number: 1,
          instruction: "Cut beef into uniform 1.5-inch cubes and slice onions thinly. Heat oil in a heavy pot over medium-high heat and fry onions for 6 minutes until golden brown.",
          timerMinutes: 6,
        },
        {
          step_number: 2,
          instruction: "Stir in ginger-garlic paste and ground spices with a splash of water over medium heat for 3 minutes until oil separates from the masala.",
          timerMinutes: 3,
        },
        {
          step_number: 3,
          instruction: "Add beef cubes, sear for 5 minutes to seal, then pour in warm water, cover tightly, and simmer on low heat for 20 minutes until fork-tender.",
          timerMinutes: 20,
        },
        {
          step_number: 4,
          instruction: "Uncover, add slit green chilies, and sauté on medium-high for 2 minutes until gravy clings to the meat. Rest 2 minutes and serve.",
          timerMinutes: 2,
        }
      );
    }
  }
  // 3. Chicken archetype
  else if (hasChicken) {
    if (hasRice && !isLowCarb && !isQuick) {
      cuisine = "Asian Fusion";
      titleEn = "Aromatic Spiced Chicken & Rice Bowl";
      taglineEn = "Juicy seared chicken served over fluffy fragrant rice with caramelized onions.";
      prepTime = 10;
      cookTime = 20;
      difficulty = "Medium";
      baseCalories = 520;
      baseProtein = 38;
      baseCarbs = 56;
      baseFats = 14;

      generatedIngredients.push(
        {
          name: "Boneless Chicken Thighs or Breast (Diced)",
          quantity: Math.round(350 * scale),
          unit: "grams",
        },
        {
          name: "Basmati or Aromatic Rice (Rinsed)",
          quantity: roundQty(1 * scale, 0.5),
          unit: "cup",
        },
        {
          name: "Water (for cooking rice)",
          quantity: roundQty(2 * scale, 0.5),
          unit: "cups",
        },
        {
          name: "Sliced Onions",
          quantity: roundQty(1 * scale, 0.5),
          unit: "medium",
        },
        {
          name: "Minced Garlic",
          quantity: Math.max(2, Math.round(4 * scale)),
          unit: "cloves",
        },
        {
          name: "Cooking Oil or Butter",
          quantity: roundQty(2 * scale, 0.5),
          unit: "tbsp",
        },
        {
          name: "Cumin, Paprika & Salt",
          quantity: roundQty(1.5 * scale, 0.5),
          unit: "tsp",
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: "Rinse rice until water runs clear, combine with measured water and a pinch of salt in a pot, bring to a boil, then cover and simmer on low heat for 14 minutes until fluffy.",
          timerMinutes: 14,
        },
        {
          step_number: 2,
          instruction: "While rice cooks, toss diced chicken with cumin, paprika, and salt. Heat oil in a skillet over medium-high heat and sear chicken undisturbed for 4 minutes until golden.",
          timerMinutes: 4,
        },
        {
          step_number: 3,
          instruction: "Add onions and garlic to the chicken and sauté on medium heat for 4 minutes until onions soften and chicken reaches 165°F (no pink inside).",
          timerMinutes: 4,
        },
        {
          step_number: 4,
          instruction: "Fluff the rested rice with a fork, spoon into bowls, and top with the pan-seared chicken and pan drippings.",
        }
      );
    } else {
      cuisine = isLowCarb || diet === "High Protein" ? "Continental" : "Bangladeshi";
      titleEn = cuisine === "Continental" ? "Skillet Garlic Herb Seared Chicken" : "Quick Deshi Bhuna Chicken";
      taglineEn = "Golden-seared chicken cutlets finished in a fragrant garlic pan sauce.";
      prepTime = 6;
      cookTime = isQuick ? 12 : 16;
      difficulty = "Easy";
      spiceEn = cuisine === "Continental" ? "Mild" : "Medium Spice";
      baseCalories = 410;
      baseProtein = 44;
      baseCarbs = 6;
      baseFats = 21;

      generatedIngredients.push(
        {
          name: "Chicken Breast or Thigh Cutlets",
          quantity: Math.round(400 * scale),
          unit: "grams",
        },
        {
          name: "Minced Fresh Garlic",
          quantity: Math.max(2, Math.round(4 * scale)),
          unit: "cloves",
        },
        {
          name: "Sliced Onions",
          quantity: roundQty(1 * scale, 0.5),
          unit: "medium",
        },
        {
          name: "Butter or Cooking Oil",
          quantity: roundQty(2 * scale, 0.5),
          unit: "tbsp",
        },
        {
          name: "Salt, Black Pepper & Paprika/Turmeric",
          quantity: roundQty(1.5 * scale, 0.5),
          unit: "tsp",
        }
      );

      if (hasChili || cuisine === "Bangladeshi") {
        generatedIngredients.push({
          name: "Green Chilies",
          quantity: Math.max(1, Math.round(2 * scale)),
          unit: "pieces",
        });
      }

      steps.push(
        {
          step_number: 1,
          instruction: "Pat chicken cutlets dry and season evenly with salt, black pepper, and spices. Mince garlic and slice onions thinly.",
        },
        {
          step_number: 2,
          instruction: "Heat oil or butter in a skillet over medium-high heat. Sear chicken for 5 minutes on the first side without moving until deeply golden.",
          timerMinutes: 5,
        },
        {
          step_number: 3,
          instruction: "Flip chicken, reduce heat to medium, and add onions and garlic around the pan. Cook 5–6 minutes until chicken reaches 165°F and aromatics turn tender.",
          timerMinutes: 6,
        },
        {
          step_number: 4,
          instruction: "Rest chicken on a warm plate for 3 minutes before slicing so juices stay locked inside, spooning pan juices on top.",
          timerMinutes: 3,
        }
      );
    }
  }
  // 4. Egg archetypes (Fried Rice, Shakshuka, or Quick Omelette/Scramble)
  else if (hasEgg) {
    cuisine = hasRice ? "Asian Fusion" : hasTomato ? "Mediterranean" : "Bangladeshi";
    difficulty = "Easy";

    if (hasRice && !isLowCarb) {
      titleEn = "15-Minute Wok Egg Fried Rice";
      taglineEn = "High-heat wok-tossed cooked rice with fluffy scrambled eggs, garlic, and crisp onions.";
      prepTime = 5;
      cookTime = 10;
      spiceEn = "Mild";
      baseCalories = 410;
      baseProtein = 18;
      baseCarbs = 52;
      baseFats = 14;

      generatedIngredients.push(
        {
          name: "Cooked Cold Rice (Day-old preferred)",
          quantity: roundQty(2 * scale, 0.5),
          unit: "cups",
        },
        {
          name: "Large Eggs (Beaten)",
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: "pieces",
        },
        {
          name: "Minced Garlic",
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: "cloves",
        },
        {
          name: "Finely Chopped Onion",
          quantity: roundQty(0.5 * scale, 0.25),
          unit: "cup",
        },
        {
          name: "Neutral Cooking Oil",
          quantity: roundQty(2 * scale, 0.5),
          unit: "tbsp",
        },
        {
          name: "Soy Sauce & Black Pepper",
          quantity: roundQty(1 * scale, 0.5),
          unit: "tbsp",
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: "Break up any clumps in the cooked rice with wet fingers. Whisk eggs with a pinch of salt and mince garlic and onions.",
        },
        {
          step_number: 2,
          instruction: "Heat 1 tbsp oil in a wok or large skillet over high heat. Pour in beaten eggs and scramble rapidly for 45 seconds until just set into soft curds; transfer to a plate.",
          timerMinutes: 1,
        },
        {
          step_number: 3,
          instruction: "Add remaining oil over medium-high heat, sauté onions and garlic for 2 minutes until fragrant, then add rice and stir-fry for 3 minutes until grains dance and crisp slightly.",
          timerMinutes: 5,
        },
        {
          step_number: 4,
          instruction: "Return scrambled eggs to the wok, drizzle soy sauce around the hot edges, season with black pepper, toss 1 minute, and serve hot.",
          timerMinutes: 1,
        }
      );
    } else if (hasTomato) {
      titleEn = "Skillet Spiced Shakshuka with Jammy Eggs";
      taglineEn = "Farm eggs gently poached inside a bubbling spiced tomato and garlic skillet sauce.";
      prepTime = 5;
      cookTime = 14;
      spiceEn = "Medium Spice";
      baseCalories = 310;
      baseProtein = 19;
      baseCarbs = 15;
      baseFats = 19;

      generatedIngredients.push(
        {
          name: "Large Eggs",
          quantity: Math.max(2, Math.round(4 * scale)),
          unit: "pieces",
        },
        {
          name: "Ripe Tomatoes (Finely Chopped)",
          quantity: roundQty(2 * scale, 0.5),
          unit: "cups",
        },
        {
          name: "Diced Onion",
          quantity: roundQty(1 * scale, 0.5),
          unit: "medium",
        },
        {
          name: "Minced Garlic",
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: "cloves",
        },
        {
          name: "Olive Oil or Cooking Oil",
          quantity: roundQty(2 * scale, 0.5),
          unit: "tbsp",
        },
        {
          name: "Cumin, Paprika & Salt",
          quantity: roundQty(1.5 * scale, 0.5),
          unit: "tsp",
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: "Heat oil in a skillet over medium heat. Sauté diced onion for 4 minutes until soft and translucent, then stir in minced garlic and spices for 1 minute.",
          timerMinutes: 5,
        },
        {
          step_number: 2,
          instruction: "Add chopped tomatoes and simmer over medium-low heat for 5 minutes, mashing gently until thickened into a rich, chunky sauce.",
          timerMinutes: 5,
        },
        {
          step_number: 3,
          instruction: "Make small wells in the sauce with a spoon and crack an egg into each. Cover and poach on low heat for 4–5 minutes until whites are set and yolks remain jammy.",
          timerMinutes: 5,
        }
      );
    } else {
      titleEn = "Golden Deshi Masala Egg Omelette";
      taglineEn = "Fluffy folded eggs seared quickly with onions, green chilies, and fresh herbs.";
      prepTime = 4;
      cookTime = 5;
      spiceEn = "Medium Spice";
      baseCalories = 280;
      baseProtein = 20;
      baseCarbs = 5;
      baseFats = 20;

      generatedIngredients.push(
        {
          name: "Farm Eggs",
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: "pieces",
        },
        {
          name: "Finely Chopped Onion",
          quantity: roundQty(0.5 * scale, 0.25),
          unit: "cup",
        },
        {
          name: "Green Chilies (Finely Chopped)",
          quantity: Math.max(1, Math.round(2 * scale)),
          unit: "pieces",
        },
        {
          name: "Butter or Cooking Oil",
          quantity: roundQty(1.5 * scale, 0.5),
          unit: "tbsp",
        },
        {
          name: "Salt & Black Pepper",
          quantity: roundQty(0.5 * scale, 0.25),
          unit: "tsp",
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: "Finely dice onion and green chilies. Whisk eggs vigorously in a bowl with salt, black pepper, onions, and chilies until frothy.",
        },
        {
          step_number: 2,
          instruction: "Heat oil or butter in a nonstick skillet over medium heat until shimmering. Pour in the egg mixture and swirl gently so it coats the pan evenly.",
          timerMinutes: 2,
        },
        {
          step_number: 3,
          instruction: "Cook undisturbed for 2 minutes until edges set and underside turns golden, then fold in half and cook 45 seconds more until tender inside. Serve immediately.",
          timerMinutes: 2,
        }
      );
    }
  }
  // 5. Fish archetype
  else if (hasFish) {
    cuisine = "Bangladeshi";
    titleEn = "Pan-Seared Mustard Spiced Fish Fillet";
    taglineEn = "Crisp-edged turmeric fish fillets finished with fragrant garlic and mustard oil.";
    prepTime = 7;
    cookTime = 12;
    difficulty = "Easy";
    baseCalories = 370;
    baseProtein = 34;
    baseCarbs = 4;
    baseFats = 23;

    generatedIngredients.push(
      {
        name: "Fish Fillets or Steaks",
        quantity: Math.round(350 * scale),
        unit: "grams",
      },
      {
        name: "Mustard Oil or Cooking Oil",
        quantity: roundQty(2 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Minced Garlic",
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: "cloves",
      },
      {
        name: "Sliced Onions",
        quantity: roundQty(0.5 * scale, 0.25),
        unit: "cup",
      },
      {
        name: "Turmeric, Chili Powder & Salt",
        quantity: roundQty(1 * scale, 0.5),
        unit: "tsp",
      },
      {
        name: "Green Chilies (Slit)",
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: "pieces",
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: "Pat fish dry and rub evenly with turmeric, chili powder, and salt. Let sit 5 minutes while slicing onions and garlic.",
      },
      {
        step_number: 2,
        instruction: "Heat mustard oil in a skillet over medium-high heat until shimmering. Sear fish undisturbed for 4 minutes until crisp and golden, then flip carefully and sear 3 minutes more.",
        timerMinutes: 7,
      },
      {
        step_number: 3,
        instruction: "Scatter sliced onions, garlic, and slit green chilies into the pan around the fish and sauté on medium heat for 3 minutes until fragrant and fish flakes cleanly.",
        timerMinutes: 3,
      }
    );
  }
  // 6. Lentil / Dal archetype
  else if (hasLentils) {
    cuisine = "Bangladeshi";
    titleEn = "Golden Garlic Tarka Dal";
    taglineEn = "Silky simmered lentils tempered with sizzling garlic, cumin, and browned onions.";
    prepTime = 5;
    cookTime = isQuick ? 15 : 20;
    difficulty = "Easy";
    spiceEn = "Mild-Medium";
    baseCalories = 290;
    baseProtein = 16;
    baseCarbs = 44;
    baseFats = 6;

    generatedIngredients.push(
      {
        name: "Red Lentils (Masoor Dal, Rinsed)",
        quantity: roundQty(1 * scale, 0.25),
        unit: "cup",
      },
      {
        name: "Water (for simmering)",
        quantity: roundQty(3 * scale, 0.5),
        unit: "cups",
      },
      {
        name: "Sliced Garlic",
        quantity: Math.max(3, Math.round(5 * scale)),
        unit: "cloves",
      },
      {
        name: "Sliced Onions",
        quantity: roundQty(0.5 * scale, 0.25),
        unit: "cup",
      },
      {
        name: "Ghee or Mustard Oil",
        quantity: roundQty(1.5 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Turmeric, Whole Cumin & Salt",
        quantity: roundQty(1.5 * scale, 0.5),
        unit: "tsp",
      },
      {
        name: "Green Chilies (Slit)",
        quantity: Math.max(1, Math.round(2 * scale)),
        unit: "pieces",
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: "Rinse lentils until water runs clear. Combine lentils, water, turmeric, and salt in a pot; bring to a boil over high heat, then simmer uncovered on medium-low for 12 minutes until lentils break down and turn creamy.",
        timerMinutes: 12,
      },
      {
        step_number: 2,
        instruction: "In a small skillet, heat ghee or oil over medium heat. Add whole cumin, sliced garlic, onions, and slit green chilies; fry for 3 minutes until garlic turns crisp and golden.",
        timerMinutes: 3,
      },
      {
        step_number: 3,
        instruction: "Pour the sizzling tarka directly over the hot simmered dal, cover immediately for 2 minutes to trap the aroma, stir gently, and serve hot.",
        timerMinutes: 2,
      }
    );
  }
  // 7. Paneer / Tofu archetype
  else if (hasPaneer) {
    cuisine = "Indo-Chinese";
    titleEn = "Crispy Chili Garlic Paneer Skillet";
    taglineEn = "Golden pan-crisped paneer cubes tossed in a savory garlic and onion glaze.";
    prepTime = 6;
    cookTime = 12;
    difficulty = "Easy";
    baseCalories = 410;
    baseProtein = 24;
    baseCarbs = 14;
    baseFats = 28;

    generatedIngredients.push(
      {
        name: "Paneer or Firm Tofu (Cubed)",
        quantity: Math.round(250 * scale),
        unit: "grams",
      },
      {
        name: "Sliced Onions",
        quantity: roundQty(0.75 * scale, 0.25),
        unit: "cup",
      },
      {
        name: "Minced Garlic",
        quantity: Math.max(2, Math.round(4 * scale)),
        unit: "cloves",
      },
      {
        name: "Cooking Oil",
        quantity: roundQty(2 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Black Pepper, Paprika & Salt",
        quantity: roundQty(1 * scale, 0.5),
        unit: "tsp",
      },
      {
        name: "Green Chilies (Slit)",
        quantity: Math.max(1, Math.round(2 * scale)),
        unit: "pieces",
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: "Cut paneer or pressed tofu into uniform 1-inch cubes and pat thoroughly dry.",
      },
      {
        step_number: 2,
        instruction: "Heat oil in a skillet over medium-high heat. Sear cubes undisturbed for 3 minutes per side until golden and crisp, then transfer to a plate.",
        timerMinutes: 6,
      },
      {
        step_number: 3,
        instruction: "In the same pan over medium heat, sauté onions, garlic, and green chilies for 3 minutes until glossy. Return paneer, season with spices and salt, toss 1 minute, and serve.",
        timerMinutes: 4,
      }
    );
  }
  // 8. Potato / Vegetarian Pantry Hash fallback
  else {
    cuisine = "Bangladeshi";
    titleEn = "Crispy Golden Potato & Onion Bhaji";
    taglineEn = "Crisp skillet-toasted potatoes with caramelized onions, turmeric, and aromatic garlic.";
    prepTime = 6;
    cookTime = isQuick ? 14 : 16;
    difficulty = "Easy";
    baseCalories = 290;
    baseProtein = 7;
    baseCarbs = 44;
    baseFats = 10;

    generatedIngredients.push(
      {
        name: "Potatoes (Uniformly Diced)",
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: "medium",
      },
      {
        name: "Sliced Onions",
        quantity: roundQty(1 * scale, 0.5),
        unit: "medium",
      },
      {
        name: "Minced Garlic",
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: "cloves",
      },
      {
        name: "Cooking Oil",
        quantity: roundQty(2 * scale, 0.5),
        unit: "tbsp",
      },
      {
        name: "Turmeric, Cumin & Salt",
        quantity: roundQty(1 * scale, 0.5),
        unit: "tsp",
      },
      {
        name: "Green Chilies (Slit)",
        quantity: Math.max(1, Math.round(2 * scale)),
        unit: "pieces",
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: "Dice potatoes into uniform 1/2-inch cubes, rinse away surface starch, and pat dry so they crisp rather than steam.",
      },
      {
        step_number: 2,
        instruction: "Heat oil in a wide skillet over medium-high heat. Add potatoes, turmeric, and salt; sear undisturbed for 4 minutes until undersides turn crisp and golden.",
        timerMinutes: 4,
      },
      {
        step_number: 3,
        instruction: "Cover on medium-low heat for 5 minutes until potatoes are fork-tender inside, then uncover, add onions, garlic, and green chilies, and sauté 4 minutes until browned.",
        timerMinutes: 9,
      }
    );
  }

  // Optional tomato addition if user included tomato and it wasn't already part of shakshuka
  if (hasTomato && !generatedIngredients.some((i) => i.name.toLowerCase().includes("tomato"))) {
    generatedIngredients.push({
      name: "Tomatoes (Diced)",
      quantity: roundQty(1 * scale, 0.5),
      unit: "medium",
    });
  }

  // Add subtle onion/garlic note only if user explicitly passed garlic/onion and we didn't include them (safety check)
  if (hasOnion && !generatedIngredients.some((i) => i.name.toLowerCase().includes("onion"))) {
    generatedIngredients.push({
      name: "Sliced Onions",
      quantity: roundQty(1 * scale, 0.5),
      unit: "medium",
    });
  }
  if (hasGarlic && !generatedIngredients.some((i) => i.name.toLowerCase().includes("garlic"))) {
    generatedIngredients.push({
      name: "Fresh Garlic (Minced)",
      quantity: Math.max(2, Math.round(3 * scale)),
      unit: "cloves",
    });
  }

  substitutions.push(
    {
      ingredient: "Butter / Ghee",
      substitute: "Mustard oil or Olive oil",
      reason: "Provides healthy plant fats with distinct appetizing aroma",
    },
    {
      ingredient: "Fresh Garlic",
      substitute: "1/2 tsp garlic powder per 2 cloves",
      reason: "Delivers mellow roasted garlic flavor in a pinch",
    }
  );

  return {
    id: `ai-custom-${Date.now()}`,
    title: titleEn,
    title_en: titleEn,
    tagline: taglineEn,
    cuisine,
    category: "AI Chef Invented",
    diet,
    prepTime,
    cookTime,
    totalTime: prepTime + cookTime,
    servings,
    difficulty,
    spiceLevel: spiceEn,
    // Macros are strictly per serving
    macros: {
      calories: Math.round(baseCalories),
      protein: Math.round(baseProtein),
      carbs: Math.round(baseCarbs),
      fats: Math.round(baseFats),
    },
    ingredients: generatedIngredients,
    steps,
    substitutions,
    chefTips: "Always taste for salt right before turning off the heat, and adjust acidity with a squeeze of lemon if flavors feel heavy.",
    isAiGenerated: true,
    createdAt: new Date().toISOString(),
  };
}
