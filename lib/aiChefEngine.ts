export interface GeneratedRecipe {
  id: string;
  title: { en: string; bn: string };
  title_en: string;
  title_bn: string;
  tagline: { en: string; bn: string };
  cuisine: string;
  category: string;
  diet: string;
  prepTime: number; // minutes
  cookTime: number; // minutes
  totalTime: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  spiceLevel: { en: string; bn: string };
  macros: {
    calories: number; // per serving
    protein: number; // per serving (g)
    carbs: number; // per serving (g)
    fats: number; // per serving (g)
  };
  ingredients: {
    name: { en: string; bn: string };
    quantity: number;
    unit: { en: string; bn: string };
    notes?: { en: string; bn: string };
  }[];
  steps: {
    step_number: number;
    instruction: { en: string; bn: string };
    timerMinutes?: number;
    tip?: { en: string; bn: string };
  }[];
  substitutions: {
    ingredient: { en: string; bn: string };
    substitute: { en: string; bn: string };
    reason: { en: string; bn: string };
  }[];
  chefTips: { en: string; bn: string };
  isAiGenerated: boolean;
  createdAt: string;
}

export interface SynthesisParams {
  ingredients: string[];
  diet?: string; // 'High Protein' | 'Quick < 20m' | 'Budget Friendly' | 'Deshi Comfort' | 'Low Carb' | 'Vegetarian'
  language?: "en" | "bn";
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

  const hasChicken = !isVegetarian && tokenMatches(rawIngs, ["chicken", "murgi", "murghi", "morog", "মুরগি", "চিকেন"]);
  const hasBeef = !isVegetarian && tokenMatches(rawIngs, ["beef", "steak", "gorur mangsho", "mutton", "মাংস", "গরুর মাংস"]);
  const hasFish = !isVegetarian && tokenMatches(rawIngs, ["fish", "mach", "maach", "ilish", "rui", "salmon", "tilapia", "মাছ"]);
  const hasEgg = !isVegetarian && tokenMatches(rawIngs, ["egg", "dim", "deem", "anda", "ডিম"]);
  const hasRice = tokenMatches(rawIngs, ["rice", "bhat", "chaal", "chal", "polao", "ভাত", "চাল"]);
  const hasPasta = tokenMatches(rawIngs, ["pasta", "spaghetti", "penne", "fettuccine", "macaroni", "noodle", "পাস্তা"]);
  const hasPotato = tokenMatches(rawIngs, ["potato", "aloo", "alu", "আলু"]);
  const hasLentils = tokenMatches(rawIngs, ["lentil", "dal", "daal", "dhal", "moong", "masoor", "ডাল"]);
  const hasPaneer = tokenMatches(rawIngs, ["paneer", "tofu", "cheese", "cottage cheese", "পনির", "টোফু"]);
  const hasMushroom = tokenMatches(rawIngs, ["mushroom", "মাশরুম"]);
  const hasGarlic = tokenMatches(rawIngs, ["garlic", "roshun", "rosun", "রসুন"]);
  const hasOnion = tokenMatches(rawIngs, ["onion", "peyaj", "piyaj", "piaz", "পেঁয়াজ"]);
  const hasTomato = tokenMatches(rawIngs, ["tomato", "টমেটো"]);
  const hasChili = tokenMatches(rawIngs, ["chili", "chilli", "morich", "mirch", "মরিচ", "কাঁচা মরিচ"]);

  let titleEn = "Chef's Artisan Pantry Skillet";
  let titleBn = "শেফের স্পেশাল প্যান ফ্রাই";
  let taglineEn = "A balanced, flavor-packed dish crafted from your pantry staples.";
  let taglineBn = "আপনার কিচেনের উপকরণ দিয়ে তৈরি একটি পুষ্টিকর ও সুস্বাদু খাবার।";
  let cuisine = "Bangladeshi";
  let prepTime = 8;
  let cookTime = 12;
  let difficulty: "Easy" | "Medium" | "Hard" = "Easy";
  let spiceEn = "Medium Spice";
  let spiceBn = "মাঝারি ঝাল";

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
    spiceBn = "হালকা ঝাল";
    prepTime = 5;
    cookTime = isQuick ? 14 : 16;

    if (hasMushroom) {
      titleEn = "Creamy Garlic Parmesan Mushroom Pasta";
      titleBn = "ক্রিমি গার্লিক পারমেসান মাশরুম পাস্তা";
      taglineEn = "Al dente pasta tossed with seared mushrooms, roasted garlic, cream, and parmesan cheese.";
      taglineBn = "সোনালী ভাজা মাশরুম, রসুন, ক্রিম ও পারমেসান চিজের সাথে সিল্কি ইতালিয়ান পাস্তা।";
      baseCalories = 510;
      baseProtein = 18;
      baseCarbs = 62;
      baseFats = 21;
    } else {
      titleEn = "15-Minute Aglio e Olio Garlic Pasta";
      titleBn = "১৫-মিনিট অলিভ অয়েল ও রসুন পাস্তা";
      taglineEn = "Silky pasta emulsified with golden garlic, olive oil, starchy pasta water, and herbs.";
      taglineBn = "সোনালী ভাজা রসুন, অলিভ অয়েল ও পাস্তার স্টার্চি পানিতে তৈরি দ্রুত ইতালিয়ান পাস্তা।";
      baseCalories = 440;
      baseProtein = 13;
      baseCarbs = 64;
      baseFats = 15;
    }

    generatedIngredients.push(
      {
        name: { en: "Pasta (Fettuccine or Penne)", bn: "পাস্তা (ফেটুচিনি বা পেনে)" },
        quantity: Math.round(180 * scale),
        unit: { en: "grams", bn: "গ্রাম" },
      },
      {
        name: { en: "Water for Boiling (plus 1 tbsp salt)", bn: "সেদ্ধ করার জন্য পানি ও লবণ" },
        quantity: roundQty(4 * scale, 0.5),
        unit: { en: "cups", bn: "কাপ" },
      }
    );

    if (hasMushroom) {
      generatedIngredients.push(
        {
          name: { en: "Sliced Mushrooms", bn: "মাশরুম কুচি" },
          quantity: Math.round(150 * scale),
          unit: { en: "grams", bn: "গ্রাম" },
        },
        {
          name: { en: "Heavy Cream", bn: "হেভি ক্রিম" },
          quantity: roundQty(0.5 * scale, 0.25),
          unit: { en: "cup", bn: "কাপ" },
        },
        {
          name: { en: "Grated Parmesan Cheese", bn: "পারমেসান চিজ গুঁড়া" },
          quantity: roundQty(0.35 * scale, 0.25),
          unit: { en: "cup", bn: "কাপ" },
        }
      );
    }

    generatedIngredients.push(
      {
        name: { en: "Fresh Garlic (Thinly Sliced)", bn: "পাতলা রসুন কুচি" },
        quantity: Math.max(2, Math.round(4 * scale)),
        unit: { en: "cloves", bn: "কোয়া" },
      },
      {
        name: { en: "Olive Oil or Butter", bn: "অলিভ অয়েল বা মাখন" },
        quantity: roundQty(2 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Salt & Cracked Black Pepper", bn: "লবণ ও গোলমরিচ গুঁড়া" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "tsp", bn: "চা চামচ" },
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: {
          en: "Bring generously salted water to a rolling boil over high heat and cook pasta for 9 minutes until al dente. Reserve 1/2 cup starchy pasta water before draining.",
          bn: "বড় হাঁড়িতে উচ্চ আঁচে লবণাক্ত পানি ফুটিয়ে পাস্তা ৯ মিনিট আল দান্তে হওয়া পর্যন্ত সেদ্ধ করুন। পানি ঝরানোর আগে আধা কাপ পাস্তার পানি তুলে রাখুন।",
        },
        timerMinutes: 9,
      },
      {
        step_number: 2,
        instruction: {
          en: hasMushroom
            ? "Warm oil or butter in a wide skillet over medium-high heat. Sear sliced mushrooms undisturbed for 4 minutes until deeply browned, then add sliced garlic for 45 seconds until fragrant."
            : "Warm olive oil in a wide skillet over medium-low heat. Gently sauté sliced garlic for 2 minutes until pale golden and fragrant—do not brown.",
          bn: hasMushroom
            ? "বড় প্যানে মাঝারি-উচ্চ আঁচে মাখন বা তেল গরম করে মাশরুম ৪ মিনিট বাদামি হওয়া পর্যন্ত ভাজুন, এরপর রসুন দিয়ে ৪৫ সেকেন্ড নেড়ে নিন।"
            : "প্যানে মাঝারি-কম আঁচে অলিভ অয়েল গরম করে রসুন কুচি ২ মিনিট হালকা সোনালী হওয়া পর্যন্ত ভাজুন; পোড়াবেন না।",
        },
        timerMinutes: hasMushroom ? 4 : 2,
      },
      {
        step_number: 3,
        instruction: {
          en: hasMushroom
            ? "Pour in heavy cream and 1/4 cup reserved pasta water over medium-low heat. Simmer for 3 minutes until slightly thickened, then fold in drained pasta and parmesan until glossy."
            : "Add drained pasta and 1/3 cup reserved pasta water to the garlic oil over medium heat. Toss vigorously for 2 minutes until the water and oil emulsify into a glossy glaze.",
          bn: hasMushroom
            ? "মাঝারি-কম আঁচে ক্রিম ও পাস্তার পানি দিয়ে ৩ মিনিট ফুটিয়ে ঘন করুন, তারপর সেদ্ধ পাস্তা ও চিজ মিশিয়ে সিল্কি করুন।"
            : "মাঝারি আঁচে সেদ্ধ পাস্তা ও ১/৩ কাপ পাস্তার পানি ঢেলে ২ মিনিট দ্রুত টস করুন যতক্ষণ না চকচকে সস তৈরি হয়।",
        },
        timerMinutes: hasMushroom ? 3 : 2,
      },
      {
        step_number: 4,
        instruction: {
          en: "Remove from heat, season with cracked black pepper and salt to taste, and serve warm immediately.",
          bn: "চুলা বন্ধ করে গোলমরিচ ও স্বাদমতো লবণ ছড়িয়ে গরম গরম পরিবেশন করুন।",
        },
      }
    );
  }
  // 2. Beef archetype
  else if (hasBeef) {
    cuisine = "Bangladeshi";
    titleEn = isQuick ? "Quick Garlic Pepper Beef Stir-Fry" : "Deshi Bhuna Beef Masala";
    titleBn = isQuick ? "ঝটপট গার্লিক পেপার বিফ স্টার-ফ্রাই" : "দেশি স্টাইল গরুর মাংস ভুনা";
    taglineEn = isQuick
      ? "Thinly sliced tender beef seared hot with garlic, onions, and cracked black pepper."
      : "Rich caramelized onion and warm spice masala slow-braised with tender beef cubes.";
    taglineBn = isQuick
      ? "রসুন, পেঁয়াজ ও গোলমরিচের সাথে উচ্চ আঁচে ভাজা নরম গরুর মাংস।"
      : "ক্যারামেলাইজড পেঁয়াজ ও গরম মসলায় ধাপে ধাপে কষানো খাঁটি গরুর মাংস ভুনা।";
    prepTime = isQuick ? 8 : 12;
    cookTime = isQuick ? 12 : 35;
    difficulty = isQuick ? "Easy" : "Medium";
    baseCalories = 480;
    baseProtein = 42;
    baseCarbs = 10;
    baseFats = 28;

    generatedIngredients.push(
      {
        name: { en: isQuick ? "Beef Strips (Thinly Sliced)" : "Beef Chuck Cubes", bn: "গরুর মাংস টুকরো" },
        quantity: Math.round(350 * scale),
        unit: { en: "grams", bn: "গ্রাম" },
      },
      {
        name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "cup", bn: "কাপ" },
      },
      {
        name: { en: "Minced Garlic & Ginger", bn: "আদা-রসুন বাটা" },
        quantity: roundQty(1.5 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Cooking Oil", bn: "রান্নার তেল" },
        quantity: roundQty(2 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Turmeric, Cumin, Coriander & Salt", bn: "হলুদ, জিরা, ধনে গুঁড়া ও লবণ" },
        quantity: roundQty(1.5 * scale, 0.5),
        unit: { en: "tsp", bn: "চা চামচ" },
      }
    );

    if (hasChili || cuisine === "Bangladeshi") {
      generatedIngredients.push({
        name: { en: "Green Chilies (Slit)", bn: "কাঁচা মরিচ চেরা" },
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: { en: "pieces", bn: "টি" },
      });
    }

    if (isQuick) {
      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Slice beef thinly across the grain and pat dry with paper towels. Toss with spices and salt so the surface sears cleanly.",
            bn: "গরুর মাংস পাতলা ফালি করে কেটে ভালোভাবে পানি মুছে মসলা ও লবণ মাখিয়ে নিন।",
          },
        },
        {
          step_number: 2,
          instruction: {
            en: "Heat oil in a heavy skillet over high heat until shimmering. Sear beef in a single layer for 3 minutes undisturbed until browned on the edges.",
            bn: "ভারী প্যানে উচ্চ আঁচে তেল গরম করে মাংস ছড়িয়ে ৩ মিনিট না নেড়ে বাদামি করে ভাজুন।",
          },
          timerMinutes: 3,
        },
        {
          step_number: 3,
          instruction: {
            en: "Add sliced onions, minced garlic, and green chilies. Stir-fry on medium-high heat for 4 minutes until onions soften and beef is cooked through.",
            bn: "পেঁয়াজ, রসুন ও কাঁচা মরিচ যোগ করে মাঝারি-উচ্চ আঁচে ৪ মিনিট নেড়ে ভাজুন যতক্ষণ না মাংস পুরোপুরি সিদ্ধ হয়।",
          },
          timerMinutes: 4,
        },
        {
          step_number: 4,
          instruction: {
            en: "Rest off heat for 2 minutes so juices redistribute, then serve hot.",
            bn: "চুলা বন্ধ করে ২ মিনিট ঢেকে রেখে গরম গরম পরিবেশন করুন।",
          },
          timerMinutes: 2,
        }
      );
    } else {
      generatedIngredients.push({
        name: { en: "Warm Water (for braising)", bn: "গরম পানি" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "cup", bn: "কাপ" },
      });
      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Cut beef into uniform 1.5-inch cubes and slice onions thinly. Heat oil in a heavy pot over medium-high heat and fry onions for 6 minutes until golden brown.",
            bn: "মাংস সমান টুকরো করে কেটে নিন। ভারী হাঁড়িতে মাঝারি-উচ্চ আঁচে তেল গরম করে পেঁয়াজ ৬ মিনিট সোনালী হওয়া পর্যন্ত ভাজুন।",
          },
          timerMinutes: 6,
        },
        {
          step_number: 2,
          instruction: {
            en: "Stir in ginger-garlic paste and ground spices with a splash of water over medium heat for 3 minutes until oil separates from the masala.",
            bn: "আদা-রসুন বাটা ও গুঁড়া মসলা সামান্য পানি দিয়ে মাঝারি আঁচে ৩ মিনিট কষিয়ে নিন যতক্ষণ না তেল ভেসে ওঠে।",
          },
          timerMinutes: 3,
        },
        {
          step_number: 3,
          instruction: {
            en: "Add beef cubes, sear for 5 minutes to seal, then pour in warm water, cover tightly, and simmer on low heat for 20 minutes until fork-tender.",
            bn: "মাংস দিয়ে ৫ মিনিট কষিয়ে গরম পানি দিন। ঢাকনা দিয়ে কম আঁচে ২০ মিনিট রান্না করুন যতক্ষণ না মাংস নরম হয়।",
          },
          timerMinutes: 20,
        },
        {
          step_number: 4,
          instruction: {
            en: "Uncover, add slit green chilies, and sauté on medium-high for 2 minutes until gravy clings to the meat. Rest 2 minutes and serve.",
            bn: "ঢাকনা খুলে কাঁচা মরিচ দিন এবং মাঝারি-উচ্চ আঁচে ২ মিনিট নেড়ে ঝোল মাখামাখা হলে নামিয়ে পরিবেশন করুন।",
          },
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
      titleBn = "অ্যারোমেটিক স্পাইসড চিকেন রাইস বোল";
      taglineEn = "Juicy seared chicken served over fluffy fragrant rice with caramelized onions.";
      taglineBn = "সোনালী পেঁয়াজ ও সুগন্ধি চালের ভাতের সাথে পরিবেশিত মশলাদার ভাজা চিকেন।";
      prepTime = 10;
      cookTime = 20;
      difficulty = "Medium";
      baseCalories = 520;
      baseProtein = 38;
      baseCarbs = 56;
      baseFats = 14;

      generatedIngredients.push(
        {
          name: { en: "Boneless Chicken Thighs or Breast (Diced)", bn: "হাড়ছাড়া চিকেন টুকরো" },
          quantity: Math.round(350 * scale),
          unit: { en: "grams", bn: "গ্রাম" },
        },
        {
          name: { en: "Basmati or Aromatic Rice (Rinsed)", bn: "বাসমতী বা সুগন্ধি চাল" },
          quantity: roundQty(1 * scale, 0.5),
          unit: { en: "cup", bn: "কাপ" },
        },
        {
          name: { en: "Water (for cooking rice)", bn: "ভাত রান্নার পানি" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "cups", bn: "কাপ" },
        },
        {
          name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
          quantity: roundQty(1 * scale, 0.5),
          unit: { en: "medium", bn: "টি" },
        },
        {
          name: { en: "Minced Garlic", bn: "রসুন কুচি" },
          quantity: Math.max(2, Math.round(4 * scale)),
          unit: { en: "cloves", bn: "কোয়া" },
        },
        {
          name: { en: "Cooking Oil or Butter", bn: "রান্নার তেল বা মাখন" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "tbsp", bn: "টেবিল চামচ" },
        },
        {
          name: { en: "Cumin, Paprika & Salt", bn: "জিরা, মরিচ গুঁড়া ও লবণ" },
          quantity: roundQty(1.5 * scale, 0.5),
          unit: { en: "tsp", bn: "চা চামচ" },
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Rinse rice until water runs clear, combine with measured water and a pinch of salt in a pot, bring to a boil, then cover and simmer on low heat for 14 minutes until fluffy.",
            bn: "চাল ধুয়ে পরিষ্কার পানিসহ হাঁড়িতে দিন। বলক এলে ঢেকে কম আঁচে ১৪ মিনিট রান্না করুন।",
          },
          timerMinutes: 14,
        },
        {
          step_number: 2,
          instruction: {
            en: "While rice cooks, toss diced chicken with cumin, paprika, and salt. Heat oil in a skillet over medium-high heat and sear chicken undisturbed for 4 minutes until golden.",
            bn: "ভাত হতে হতে চিকেনে মসলা ও লবণ মেখে মাঝারি-উচ্চ আঁচে তেল গরম করে ৪ মিনিট না নেড়ে সোনালী করে ভাজুন।",
          },
          timerMinutes: 4,
        },
        {
          step_number: 3,
          instruction: {
            en: "Add onions and garlic to the chicken and sauté on medium heat for 4 minutes until onions soften and chicken reaches 165°F (no pink inside).",
            bn: "পেঁয়াজ ও রসুন যোগ করে মাঝারি আঁচে আরও ৪ মিনিট ভাজুন যতক্ষণ না চিকেন পুরোপুরি সেদ্ধ হয়।",
          },
          timerMinutes: 4,
        },
        {
          step_number: 4,
          instruction: {
            en: "Fluff the rested rice with a fork, spoon into bowls, and top with the pan-seared chicken and pan drippings.",
            bn: "ভাত ঝরঝরে করে বাটিতে বেড়ে উপরে ভাজা চিকেন ও মসলার রস ছড়িয়ে গরম গরম পরিবেশন করুন।",
          },
        }
      );
    } else {
      cuisine = isLowCarb || diet === "High Protein" ? "Continental" : "Bangladeshi";
      titleEn = cuisine === "Continental" ? "Skillet Garlic Herb Seared Chicken" : "Quick Deshi Bhuna Chicken";
      titleBn = cuisine === "Continental" ? "প্যান-সিয়ার্ড গার্লিক হার্ব চিকেন" : "ঝটপট দেশি ভুনা চিকেন";
      taglineEn = "Golden-seared chicken cutlets finished in a fragrant garlic pan sauce.";
      taglineBn = "সোনালী ভাজা চিকেন কাটলেট রসুনের সুগন্ধি প্যান সসে তৈরি।";
      prepTime = 6;
      cookTime = isQuick ? 12 : 16;
      difficulty = "Easy";
      spiceEn = cuisine === "Continental" ? "Mild" : "Medium Spice";
      spiceBn = cuisine === "Continental" ? "হালকা ঝাল" : "মাঝারি ঝাল";
      baseCalories = 410;
      baseProtein = 44;
      baseCarbs = 6;
      baseFats = 21;

      generatedIngredients.push(
        {
          name: { en: "Chicken Breast or Thigh Cutlets", bn: "চিকেন ব্রেস্ট বা থাই কাটলেট" },
          quantity: Math.round(400 * scale),
          unit: { en: "grams", bn: "গ্রাম" },
        },
        {
          name: { en: "Minced Fresh Garlic", bn: "রসুন কুচি" },
          quantity: Math.max(2, Math.round(4 * scale)),
          unit: { en: "cloves", bn: "কোয়া" },
        },
        {
          name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
          quantity: roundQty(1 * scale, 0.5),
          unit: { en: "medium", bn: "টি" },
        },
        {
          name: { en: "Butter or Cooking Oil", bn: "মাখন বা রান্নার তেল" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "tbsp", bn: "টেবিল চামচ" },
        },
        {
          name: { en: "Salt, Black Pepper & Paprika/Turmeric", bn: "লবণ, গোলমরিচ ও মসলা" },
          quantity: roundQty(1.5 * scale, 0.5),
          unit: { en: "tsp", bn: "চা চামচ" },
        }
      );

      if (hasChili || cuisine === "Bangladeshi") {
        generatedIngredients.push({
          name: { en: "Green Chilies", bn: "কাঁচা মরিচ" },
          quantity: Math.max(1, Math.round(2 * scale)),
          unit: { en: "pieces", bn: "টি" },
        });
      }

      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Pat chicken cutlets dry and season evenly with salt, black pepper, and spices. Mince garlic and slice onions thinly.",
            bn: "চিকেন ভালোভাবে মুছে লবণ, গোলমরিচ ও মসলা মাখিয়ে নিন এবং রসুন-পেঁয়াজ কুচি করে নিন।",
          },
        },
        {
          step_number: 2,
          instruction: {
            en: "Heat oil or butter in a skillet over medium-high heat. Sear chicken for 5 minutes on the first side without moving until deeply golden.",
            bn: "মাঝারি-উচ্চ আঁচে প্যানে তেল/মাখন গরম করে চিকেন না নেড়ে এক পাশ ৫ মিনিট সোনালী করে ভাজুন।",
          },
          timerMinutes: 5,
        },
        {
          step_number: 3,
          instruction: {
            en: "Flip chicken, reduce heat to medium, and add onions and garlic around the pan. Cook 5–6 minutes until chicken reaches 165°F and aromatics turn tender.",
            bn: "চিকেন উল্টে আঁচ মাঝারি করে পেঁয়াজ ও রসুন যোগ করুন এবং ৫-৬ মিনিট রান্না করুন যতক্ষণ না ভেতর পর্যন্ত সেদ্ধ হয়।",
          },
          timerMinutes: 6,
        },
        {
          step_number: 4,
          instruction: {
            en: "Rest chicken on a warm plate for 3 minutes before slicing so juices stay locked inside, spooning pan juices on top.",
            bn: "কাটার আগে ৩ মিনিট বিশ্রাম দিন যাতে রসালো ভাব বজায় থাকে, এরপর প্যানের সস ছড়িয়ে পরিবেশন করুন।",
          },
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
      titleBn = "১৫-মিনিট এগ ফ্রাইড রাইস";
      taglineEn = "High-heat wok-tossed cooked rice with fluffy scrambled eggs, garlic, and crisp onions.";
      taglineBn = "উচ্চ আঁচে ভাজা রান্না করা ভাতের সাথে ঝুরি ডিম, রসুন ও পেঁয়াজের ঝটপট ফ্রাইড রাইস।";
      prepTime = 5;
      cookTime = 10;
      spiceEn = "Mild";
      spiceBn = "হালকা ঝাল";
      baseCalories = 410;
      baseProtein = 18;
      baseCarbs = 52;
      baseFats = 14;

      generatedIngredients.push(
        {
          name: { en: "Cooked Cold Rice (Day-old preferred)", bn: "আগে থেকে রান্না করা ঠান্ডা ভাত" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "cups", bn: "কাপ" },
        },
        {
          name: { en: "Large Eggs (Beaten)", bn: "ফেটানো ডিম" },
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: { en: "pieces", bn: "টি" },
        },
        {
          name: { en: "Minced Garlic", bn: "রসুন কুচি" },
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: { en: "cloves", bn: "কোয়া" },
        },
        {
          name: { en: "Finely Chopped Onion", bn: "মিহি পেঁয়াজ কুচি" },
          quantity: roundQty(0.5 * scale, 0.25),
          unit: { en: "cup", bn: "কাপ" },
        },
        {
          name: { en: "Neutral Cooking Oil", bn: "রান্নার তেল" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "tbsp", bn: "টেবিল চামচ" },
        },
        {
          name: { en: "Soy Sauce & Black Pepper", bn: "সয়া সস ও গোলমরিচ" },
          quantity: roundQty(1 * scale, 0.5),
          unit: { en: "tbsp", bn: "টেবিল চামচ" },
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Break up any clumps in the cooked rice with wet fingers. Whisk eggs with a pinch of salt and mince garlic and onions.",
            bn: "ঠান্ডা ভাতের দলা ভেঙে ঝরঝরে করুন। সামান্য লবণ দিয়ে ডিম ফেটিয়ে নিন এবং রসুন-পেঁয়াজ কুচি করুন।",
          },
        },
        {
          step_number: 2,
          instruction: {
            en: "Heat 1 tbsp oil in a wok or large skillet over high heat. Pour in beaten eggs and scramble rapidly for 45 seconds until just set into soft curds; transfer to a plate.",
            bn: "কড়াইয়ে উচ্চ আঁচে ১ টেবিল চামচ তেল গরম করে ফেটানো ডিম ৪৫ সেকেন্ড নেড়ে নরম ঝুরি করে তুলে রাখুন।",
          },
          timerMinutes: 1,
        },
        {
          step_number: 3,
          instruction: {
            en: "Add remaining oil over medium-high heat, sauté onions and garlic for 2 minutes until fragrant, then add rice and stir-fry for 3 minutes until grains dance and crisp slightly.",
            bn: "বাকি তেলে পেঁয়াজ ও রসুন ২ মিনিট ভেজে ভাত যোগ করুন এবং উচ্চ আঁচে ৩ মিনিট নেড়ে ঝরঝরে করে ভাজুন।",
          },
          timerMinutes: 5,
        },
        {
          step_number: 4,
          instruction: {
            en: "Return scrambled eggs to the wok, drizzle soy sauce around the hot edges, season with black pepper, toss 1 minute, and serve hot.",
            bn: "ডিমের ঝুরি ও সয়া সস দিয়ে ১ মিনিট ভালোভাবে টস করে গরম গরম পরিবেশন করুন।",
          },
          timerMinutes: 1,
        }
      );
    } else if (hasTomato) {
      titleEn = "Skillet Spiced Shakshuka with Jammy Eggs";
      titleBn = "টমেটো গ্রেভিতে স্পাইসি শাকশুকা ডিম";
      taglineEn = "Farm eggs gently poached inside a bubbling spiced tomato and garlic skillet sauce.";
      taglineBn = "রসুন ও মসলাদার টমেটো সসে ধীরে ধীরে পোচ করা নরম কুসুমের ডিম।";
      prepTime = 5;
      cookTime = 14;
      spiceEn = "Medium Spice";
      spiceBn = "মাঝারি ঝাল";
      baseCalories = 310;
      baseProtein = 19;
      baseCarbs = 15;
      baseFats = 19;

      generatedIngredients.push(
        {
          name: { en: "Large Eggs", bn: "ডিম" },
          quantity: Math.max(2, Math.round(4 * scale)),
          unit: { en: "pieces", bn: "টি" },
        },
        {
          name: { en: "Ripe Tomatoes (Finely Chopped)", bn: "পাকা টমেটো কুচি" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "cups", bn: "কাপ" },
        },
        {
          name: { en: "Diced Onion", bn: "পেঁয়াজ কুচি" },
          quantity: roundQty(1 * scale, 0.5),
          unit: { en: "medium", bn: "টি" },
        },
        {
          name: { en: "Minced Garlic", bn: "রসুন কুচি" },
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: { en: "cloves", bn: "কোয়া" },
        },
        {
          name: { en: "Olive Oil or Cooking Oil", bn: "অলিভ অয়েল বা রান্নার তেল" },
          quantity: roundQty(2 * scale, 0.5),
          unit: { en: "tbsp", bn: "টেবিল চামচ" },
        },
        {
          name: { en: "Cumin, Paprika & Salt", bn: "জিরা, মরিচ গুঁড়া ও লবণ" },
          quantity: roundQty(1.5 * scale, 0.5),
          unit: { en: "tsp", bn: "চা চামচ" },
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Heat oil in a skillet over medium heat. Sauté diced onion for 4 minutes until soft and translucent, then stir in minced garlic and spices for 1 minute.",
            bn: "প্যানে মাঝারি আঁচে তেল গরম করে পেঁয়াজ ৪ মিনিট নরম হওয়া পর্যন্ত ভাজুন, এরপর রসুন ও মসলা দিয়ে ১ মিনিট নাড়ুন।",
          },
          timerMinutes: 5,
        },
        {
          step_number: 2,
          instruction: {
            en: "Add chopped tomatoes and simmer over medium-low heat for 5 minutes, mashing gently until thickened into a rich, chunky sauce.",
            bn: "টমেটো কুচি যোগ করে মাঝারি-কম আঁচে ৫ মিনিট জ্বাল দিন যতক্ষণ না ঘন সস তৈরি হয়।",
          },
          timerMinutes: 5,
        },
        {
          step_number: 3,
          instruction: {
            en: "Make small wells in the sauce with a spoon and crack an egg into each. Cover and poach on low heat for 4–5 minutes until whites are set and yolks remain jammy.",
            bn: "চামচ দিয়ে সসের মাঝে গর্ত করে ডিম ভেঙে দিন। ঢেকে কম আঁচে ৪-৫ মিনিট রান্না করুন যাতে সাদা অংশ জমে এবং কুসুম নরম থাকে।",
          },
          timerMinutes: 5,
        }
      );
    } else {
      titleEn = "Golden Deshi Masala Egg Omelette";
      titleBn = "গোল্ডেন দেশি মশলা অমলেট";
      taglineEn = "Fluffy folded eggs seared quickly with onions, green chilies, and fresh herbs.";
      taglineBn = "পেঁয়াজ ও কাঁচা মরিচের সাথে দ্রুত ভাজা নরম ও সোনালী দেশি অমলেট।";
      prepTime = 4;
      cookTime = 5;
      spiceEn = "Medium Spice";
      spiceBn = "মাঝারি ঝাল";
      baseCalories = 280;
      baseProtein = 20;
      baseCarbs = 5;
      baseFats = 20;

      generatedIngredients.push(
        {
          name: { en: "Farm Eggs", bn: "ডিম" },
          quantity: Math.max(2, Math.round(3 * scale)),
          unit: { en: "pieces", bn: "টি" },
        },
        {
          name: { en: "Finely Chopped Onion", bn: "মিহি পেঁয়াজ কুচি" },
          quantity: roundQty(0.5 * scale, 0.25),
          unit: { en: "cup", bn: "কাপ" },
        },
        {
          name: { en: "Green Chilies (Finely Chopped)", bn: "কাঁচা মরিচ কুচি" },
          quantity: Math.max(1, Math.round(2 * scale)),
          unit: { en: "pieces", bn: "টি" },
        },
        {
          name: { en: "Butter or Cooking Oil", bn: "মাখন বা তেল" },
          quantity: roundQty(1.5 * scale, 0.5),
          unit: { en: "tbsp", bn: "টেবিল চামচ" },
        },
        {
          name: { en: "Salt & Black Pepper", bn: "লবণ ও গোলমরিচ" },
          quantity: roundQty(0.5 * scale, 0.25),
          unit: { en: "tsp", bn: "চা চামচ" },
        }
      );

      steps.push(
        {
          step_number: 1,
          instruction: {
            en: "Finely dice onion and green chilies. Whisk eggs vigorously in a bowl with salt, black pepper, onions, and chilies until frothy.",
            bn: "পেঁয়াজ ও কাঁচা মরিচ মিহি কুচি করে ডিমের সাথে লবণ ও গোলমরিচ দিয়ে ভালোভাবে ফেটিয়ে নিন।",
          },
        },
        {
          step_number: 2,
          instruction: {
            en: "Heat oil or butter in a nonstick skillet over medium heat until shimmering. Pour in the egg mixture and swirl gently so it coats the pan evenly.",
            bn: "প্যানে মাঝারি আঁচে তেল বা মাখন গরম করে ফেটানো ডিম ঢেলে চারপাশে ছড়িয়ে দিন।",
          },
          timerMinutes: 2,
        },
        {
          step_number: 3,
          instruction: {
            en: "Cook undisturbed for 2 minutes until edges set and underside turns golden, then fold in half and cook 45 seconds more until tender inside. Serve immediately.",
            bn: "২ মিনিট ভেজে নিচের অংশ সোনালী হলে ভাঁজ করে আরও ৪৫ সেকেন্ড রাখুন, তারপর গরম গরম পরিবেশন করুন।",
          },
          timerMinutes: 2,
        }
      );
    }
  }
  // 5. Fish archetype
  else if (hasFish) {
    cuisine = "Bangladeshi";
    titleEn = "Pan-Seared Mustard Spiced Fish Fillet";
    titleBn = "সরিষা-হলুদ মশলায় প্যান-সিয়ার্ড মাছ";
    taglineEn = "Crisp-edged turmeric fish fillets finished with fragrant garlic and mustard oil.";
    taglineBn = "হলুদ ও সরিষার তেলে মচমচে করে ভাজা রসালো মাছের ফিলে।";
    prepTime = 7;
    cookTime = 12;
    difficulty = "Easy";
    baseCalories = 370;
    baseProtein = 34;
    baseCarbs = 4;
    baseFats = 23;

    generatedIngredients.push(
      {
        name: { en: "Fish Fillets or Steaks", bn: "তাজা মাছের ফিলে বা পিস" },
        quantity: Math.round(350 * scale),
        unit: { en: "grams", bn: "গ্রাম" },
      },
      {
        name: { en: "Mustard Oil or Cooking Oil", bn: "সরিষার তেল বা রান্নার তেল" },
        quantity: roundQty(2 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Minced Garlic", bn: "রসুন কুচি" },
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: { en: "cloves", bn: "কোয়া" },
      },
      {
        name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
        quantity: roundQty(0.5 * scale, 0.25),
        unit: { en: "cup", bn: "কাপ" },
      },
      {
        name: { en: "Turmeric, Chili Powder & Salt", bn: "হলুদ, মরিচ গুঁড়া ও লবণ" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "tsp", bn: "চা চামচ" },
      },
      {
        name: { en: "Green Chilies (Slit)", bn: "কাঁচা মরিচ" },
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: { en: "pieces", bn: "টি" },
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: {
          en: "Pat fish dry and rub evenly with turmeric, chili powder, and salt. Let sit 5 minutes while slicing onions and garlic.",
          bn: "মাছের টুকরো মুছে হলুদ, মরিচ ও লবণ মাখিয়ে ৫ মিনিট রাখুন এবং পেঁয়াজ-রসুন কুচি করুন।",
        },
      },
      {
        step_number: 2,
        instruction: {
          en: "Heat mustard oil in a skillet over medium-high heat until shimmering. Sear fish undisturbed for 4 minutes until crisp and golden, then flip carefully and sear 3 minutes more.",
          bn: "মাঝারি-উচ্চ আঁচে তেল গরম করে মাছ এক পাশ ৪ মিনিট মচমচে করে ভেজে সাবধানে উল্টে আরও ৩ মিনিট ভাজুন।",
        },
        timerMinutes: 7,
      },
      {
        step_number: 3,
        instruction: {
          en: "Scatter sliced onions, garlic, and slit green chilies into the pan around the fish and sauté on medium heat for 3 minutes until fragrant and fish flakes cleanly.",
          bn: "মাছের চারপাশে পেঁয়াজ, রসুন ও কাঁচা মরিচ দিয়ে মাঝারি আঁচে ৩ মিনিট নেড়ে ভাজুন এবং পরিবেশন করুন।",
        },
        timerMinutes: 3,
      }
    );
  }
  // 6. Lentil / Dal archetype
  else if (hasLentils) {
    cuisine = "Bangladeshi";
    titleEn = "Golden Garlic Tarka Dal";
    titleBn = "রসুন ফোড়নে পাতলা-ঘন মসুর ডাল";
    taglineEn = "Silky simmered lentils tempered with sizzling garlic, cumin, and browned onions.";
    taglineBn = "জিরা, রসুন ও পেঁয়াজের বাগারে তৈরি খাঁটি ঘরোয়া ডাল।";
    prepTime = 5;
    cookTime = isQuick ? 15 : 20;
    difficulty = "Easy";
    spiceEn = "Mild-Medium";
    spiceBn = "হালকা-মাঝারি ঝাল";
    baseCalories = 290;
    baseProtein = 16;
    baseCarbs = 44;
    baseFats = 6;

    generatedIngredients.push(
      {
        name: { en: "Red Lentils (Masoor Dal, Rinsed)", bn: "মসুর ডাল (ধোয়া)" },
        quantity: roundQty(1 * scale, 0.25),
        unit: { en: "cup", bn: "কাপ" },
      },
      {
        name: { en: "Water (for simmering)", bn: "ডাল সেদ্ধ করার পানি" },
        quantity: roundQty(3 * scale, 0.5),
        unit: { en: "cups", bn: "কাপ" },
      },
      {
        name: { en: "Sliced Garlic", bn: "রসুন কুচি" },
        quantity: Math.max(3, Math.round(5 * scale)),
        unit: { en: "cloves", bn: "কোয়া" },
      },
      {
        name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
        quantity: roundQty(0.5 * scale, 0.25),
        unit: { en: "cup", bn: "কাপ" },
      },
      {
        name: { en: "Ghee or Mustard Oil", bn: "ঘি বা সরিষার তেল" },
        quantity: roundQty(1.5 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Turmeric, Whole Cumin & Salt", bn: "হলুদ, আস্ত জিরা ও লবণ" },
        quantity: roundQty(1.5 * scale, 0.5),
        unit: { en: "tsp", bn: "চা চামচ" },
      },
      {
        name: { en: "Green Chilies (Slit)", bn: "কাঁচা মরিচ" },
        quantity: Math.max(1, Math.round(2 * scale)),
        unit: { en: "pieces", bn: "টি" },
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: {
          en: "Rinse lentils until water runs clear. Combine lentils, water, turmeric, and salt in a pot; bring to a boil over high heat, then simmer uncovered on medium-low for 12 minutes until lentils break down and turn creamy.",
          bn: "ডাল ধুয়ে পানি, হলুদ ও লবণসহ হাঁড়িতে দিন। বলক এলে মাঝারি-কম আঁচে ১২ মিনিট সেদ্ধ করুন যতক্ষণ না ডাল নরম হয়ে মিশে যায়।",
        },
        timerMinutes: 12,
      },
      {
        step_number: 2,
        instruction: {
          en: "In a small skillet, heat ghee or oil over medium heat. Add whole cumin, sliced garlic, onions, and slit green chilies; fry for 3 minutes until garlic turns crisp and golden.",
          bn: "ছোট প্যানে তেল বা ঘি গরম করে জিরা, রসুন, পেঁয়াজ ও কাঁচা মরিচ ৩ মিনিট সোনালী হওয়া পর্যন্ত ভেজে বাগার তৈরি করুন।",
        },
        timerMinutes: 3,
      },
      {
        step_number: 3,
        instruction: {
          en: "Pour the sizzling tarka directly over the hot simmered dal, cover immediately for 2 minutes to trap the aroma, stir gently, and serve hot.",
          bn: "গরম বাগার ডালের উপর ঢেলে ২ মিনিট ঢেকে রাখুন যাতে সুঘ্রাণ মিশে যায়, এরপর নেড়ে পরিবেশন করুন।",
        },
        timerMinutes: 2,
      }
    );
  }
  // 7. Paneer / Tofu archetype
  else if (hasPaneer) {
    cuisine = "Indo-Chinese";
    titleEn = "Crispy Chili Garlic Paneer Skillet";
    titleBn = "চিলি গার্লিক পনির ফ্রাই";
    taglineEn = "Golden pan-crisped paneer cubes tossed in a savory garlic and onion glaze.";
    taglineBn = "সোনালী ভাজা পনির কিউব রসুন ও পেঁয়াজের মুখরোচক গ্লেজে মাখানো।";
    prepTime = 6;
    cookTime = 12;
    difficulty = "Easy";
    baseCalories = 410;
    baseProtein = 24;
    baseCarbs = 14;
    baseFats = 28;

    generatedIngredients.push(
      {
        name: { en: "Paneer or Firm Tofu (Cubed)", bn: "পনির বা ফার্ম টোফু কিউব" },
        quantity: Math.round(250 * scale),
        unit: { en: "grams", bn: "গ্রাম" },
      },
      {
        name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
        quantity: roundQty(0.75 * scale, 0.25),
        unit: { en: "cup", bn: "কাপ" },
      },
      {
        name: { en: "Minced Garlic", bn: "রসুন কুচি" },
        quantity: Math.max(2, Math.round(4 * scale)),
        unit: { en: "cloves", bn: "কোয়া" },
      },
      {
        name: { en: "Cooking Oil", bn: "রান্নার তেল" },
        quantity: roundQty(2 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Black Pepper, Paprika & Salt", bn: "গোলমরিচ, পাপরিকা ও লবণ" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "tsp", bn: "চা চামচ" },
      },
      {
        name: { en: "Green Chilies (Slit)", bn: "কাঁচা মরিচ" },
        quantity: Math.max(1, Math.round(2 * scale)),
        unit: { en: "pieces", bn: "টি" },
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: {
          en: "Cut paneer or pressed tofu into uniform 1-inch cubes and pat thoroughly dry.",
          bn: "পনির বা টোফু ১ ইঞ্চি কিউব করে কেটে ভালোভাবে পানি মুছে নিন।",
        },
      },
      {
        step_number: 2,
        instruction: {
          en: "Heat oil in a skillet over medium-high heat. Sear cubes undisturbed for 3 minutes per side until golden and crisp, then transfer to a plate.",
          bn: "মাঝারি-উচ্চ আঁচে প্যানে তেল গরম করে পনিরের প্রতি পাশ ৩ মিনিট সোনালী মচমচে করে ভেজে তুলে রাখুন।",
        },
        timerMinutes: 6,
      },
      {
        step_number: 3,
        instruction: {
          en: "In the same pan over medium heat, sauté onions, garlic, and green chilies for 3 minutes until glossy. Return paneer, season with spices and salt, toss 1 minute, and serve.",
          bn: "একই প্যানে পেঁয়াজ, রসুন ও কাঁচা মরিচ ৩ মিনিট ভেজে পনির ও মসলা দিয়ে ১ মিনিট টস করে নামিয়ে নিন।",
        },
        timerMinutes: 4,
      }
    );
  }
  // 8. Potato / Vegetarian Pantry Hash fallback
  else {
    cuisine = "Bangladeshi";
    titleEn = "Crispy Golden Potato & Onion Bhaji";
    titleBn = "মচমচে গোল্ডেন আলু ও পেঁয়াজ ভাজি";
    taglineEn = "Crisp skillet-toasted potatoes with caramelized onions, turmeric, and aromatic garlic.";
    taglineBn = "ক্যারামেলাইজড পেঁয়াজ, হলুদ ও রসুনে ভাজা মচমচে আলু ভাজি।";
    prepTime = 6;
    cookTime = isQuick ? 14 : 16;
    difficulty = "Easy";
    baseCalories = 290;
    baseProtein = 7;
    baseCarbs = 44;
    baseFats = 10;

    generatedIngredients.push(
      {
        name: { en: "Potatoes (Uniformly Diced)", bn: "আলু (সমান ছোট কিউব)" },
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: { en: "medium", bn: "টি" },
      },
      {
        name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "medium", bn: "টি" },
      },
      {
        name: { en: "Minced Garlic", bn: "রসুন কুচি" },
        quantity: Math.max(2, Math.round(3 * scale)),
        unit: { en: "cloves", bn: "কোয়া" },
      },
      {
        name: { en: "Cooking Oil", bn: "রান্নার তেল" },
        quantity: roundQty(2 * scale, 0.5),
        unit: { en: "tbsp", bn: "টেবিল চামচ" },
      },
      {
        name: { en: "Turmeric, Cumin & Salt", bn: "হলুদ, জিরা ও লবণ" },
        quantity: roundQty(1 * scale, 0.5),
        unit: { en: "tsp", bn: "চা চামচ" },
      },
      {
        name: { en: "Green Chilies (Slit)", bn: "কাঁচা মরিচ" },
        quantity: Math.max(1, Math.round(2 * scale)),
        unit: { en: "pieces", bn: "টি" },
      }
    );

    steps.push(
      {
        step_number: 1,
        instruction: {
          en: "Dice potatoes into uniform 1/2-inch cubes, rinse away surface starch, and pat dry so they crisp rather than steam.",
          bn: "আলু আধা ইঞ্চি কিউব করে কেটে ধুয়ে ভালোভাবে পানি মুছে নিন যাতে ভাজার সময় মচমচে হয়।",
        },
      },
      {
        step_number: 2,
        instruction: {
          en: "Heat oil in a wide skillet over medium-high heat. Add potatoes, turmeric, and salt; sear undisturbed for 4 minutes until undersides turn crisp and golden.",
          bn: "বড় প্যানে মাঝারি-উচ্চ আঁচে তেল গরম করে আলু, হলুদ ও লবণ দিয়ে ৪ মিনিট না নেড়ে নিচের দিক মচমচে করে ভাজুন।",
        },
        timerMinutes: 4,
      },
      {
        step_number: 3,
        instruction: {
          en: "Cover on medium-low heat for 5 minutes until potatoes are fork-tender inside, then uncover, add onions, garlic, and green chilies, and sauté 4 minutes until browned.",
          bn: "ঢেকে মাঝারি-কম আঁচে ৫ মিনিট নরম হওয়া পর্যন্ত রান্না করুন, এরপর ঢাকনা খুলে পেঁয়াজ, রসুন ও কাঁচা মরিচ দিয়ে আরও ৪ মিনিট লালচে করে ভাজুন।",
        },
        timerMinutes: 9,
      }
    );
  }

  // Optional tomato addition if user included tomato and it wasn't already part of shakshuka
  if (hasTomato && !generatedIngredients.some((i) => i.name.en.toLowerCase().includes("tomato"))) {
    generatedIngredients.push({
      name: { en: "Tomatoes (Diced)", bn: "টমেটো কুচি" },
      quantity: roundQty(1 * scale, 0.5),
      unit: { en: "medium", bn: "টি" },
    });
  }

  // Add subtle onion/garlic note only if user explicitly passed garlic/onion and we didn't include them (safety check)
  if (hasOnion && !generatedIngredients.some((i) => i.name.en.toLowerCase().includes("onion"))) {
    generatedIngredients.push({
      name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
      quantity: roundQty(1 * scale, 0.5),
      unit: { en: "medium", bn: "টি" },
    });
  }
  if (hasGarlic && !generatedIngredients.some((i) => i.name.en.toLowerCase().includes("garlic"))) {
    generatedIngredients.push({
      name: { en: "Fresh Garlic (Minced)", bn: "রসুন কুচি" },
      quantity: Math.max(2, Math.round(3 * scale)),
      unit: { en: "cloves", bn: "কোয়া" },
    });
  }

  substitutions.push(
    {
      ingredient: { en: "Butter / Ghee", bn: "মাখন / ঘি" },
      substitute: { en: "Mustard oil or Olive oil", bn: "সরিষার তেল বা অলিভ অয়েল" },
      reason: { en: "Provides healthy plant fats with distinct appetizing aroma", bn: "হৃদবান্ধব ফ্যাট এবং চমৎকার সুবাস যোগায়" },
    },
    {
      ingredient: { en: "Fresh Garlic", bn: "তাজা রসুন" },
      substitute: { en: "1/2 tsp garlic powder per 2 cloves", bn: "প্রতি ২ কোয়ার বদলে আধা চা চামচ গার্লিক পাউডার" },
      reason: { en: "Delivers mellow roasted garlic flavor in a pinch", bn: "হাতের কাছে রসুন না থাকলে সহজ বিকল্প" },
    }
  );

  return {
    id: `ai-custom-${Date.now()}`,
    title: { en: titleEn, bn: titleBn },
    title_en: titleEn,
    title_bn: titleBn,
    tagline: { en: taglineEn, bn: taglineBn },
    cuisine,
    category: "AI Chef Invented",
    diet,
    prepTime,
    cookTime,
    totalTime: prepTime + cookTime,
    servings,
    difficulty,
    spiceLevel: { en: spiceEn, bn: spiceBn },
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
    chefTips: {
      en: "Always taste for salt right before turning off the heat, and adjust acidity with a squeeze of lemon if flavors feel heavy.",
      bn: "চুলা বন্ধ করার ঠিক আগে লবণ পরখ করুন, এবং স্বাদ ভারী মনে হলে সামান্য লেবুর রস মিশিয়ে নিন।",
    },
    isAiGenerated: true,
    createdAt: new Date().toISOString(),
  };
}
