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
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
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

// Deterministic, realistic culinary synthesis engine
export function synthesizeRecipe(params: SynthesisParams): GeneratedRecipe {
  const { ingredients = [], diet = "High Protein", servings = 2 } = params;
  const rawIngs = ingredients.map((i) => i.trim().toLowerCase());

  const has = (key: string) =>
    rawIngs.some((i) => i.includes(key) || key.includes(i));

  const hasChicken = has("chicken") || has("murgi") || has("মুরগি");
  const hasEgg = has("egg") || has("dim") || has("ডিম");
  const hasFish = has("fish") || has("mach") || has("মাছ") || has("ilish");
  const hasBeef = has("beef") || has("meat") || has("মাংস");
  const hasRice = has("rice") || has("bhat") || has("ভাত") || has("চাল");
  const hasPasta = has("pasta") || has("spaghetti") || has("পাস্তা");
  const hasPotato = has("potato") || has("aloo") || has("আলু");
  const hasLentils = has("lentil") || has("dal") || has("ডাল");
  const hasPaneer = has("paneer") || has("cheese") || has("tofu") || has("পনির");
  const hasMushroom = has("mushroom") || has("মাশরুম");
  const hasGarlic = has("garlic") || has("রসুন");
  const hasOnion = has("onion") || has("পেঁয়াজ");
  const hasTomato = has("tomato") || has("টমেটো");

  // Determine main protein and carbohydrate
  let titleEn = "Chef's Artisan Pantry Skillet";
  let titleBn = "শেফের স্পেশাল প্যান ফ্রাই";
  let taglineEn = "A balanced, flavor-packed dish crafted from your exact pantry staples.";
  let taglineBn = "আপনার কিচেনের উপকরণ দিয়ে তৈরি একটি পুষ্টিকর ও সুস্বাদু খাবার।";
  let cuisine = "Fusion";
  let prepTime = 10;
  let cookTime = 15;
  let difficulty: "Easy" | "Medium" | "Hard" = "Easy";
  let spiceEn = "Medium Spice";
  let spiceBn = "মাঝারি ঝাল";

  let baseCalories = 380;
  let baseProtein = 22;
  let baseCarbs = 34;
  let baseFats = 14;

  const generatedIngredients: GeneratedRecipe["ingredients"] = [];
  const steps: GeneratedRecipe["steps"] = [];
  const substitutions: GeneratedRecipe["substitutions"] = [];

  // Scenario 1: Chicken centric
  if (hasChicken) {
    if (diet === "High Protein" || diet === "Low Carb") {
      titleEn = "Skillet Garlic Herb Chicken & Sautéed Greens";
      titleBn = "গার্লিক হার্ব চিকেন ও ভাজা সবজি";
      taglineEn = "Juicy seared chicken breast coated in a fragrant garlic-butter emulsion.";
      taglineBn = "রসুনের সুবাস ও মাখনে ভাজা তুলতুলে পুষ্টিকর চিকেন।";
      cuisine = "Continental";
      cookTime = 16;
      baseCalories = 420;
      baseProtein = 46;
      baseCarbs = 8;
      baseFats = 16;
      difficulty = "Easy";
    } else if (hasRice) {
      titleEn = "Aromatic Spiced Chicken Rice Bowl";
      titleBn = "চিকেন রাইস বোল";
      taglineEn = "Savory chicken bites tossed with toasted rice and golden onions.";
      taglineBn = "সোনালী ভাজা পেঁয়াজ ও সুগন্ধি চালের সাথে দারুণ চিকেন বোল।";
      cuisine = "Asian Fusion";
      cookTime = 20;
      baseCalories = 540;
      baseProtein = 38;
      baseCarbs = 62;
      baseFats = 12;
      difficulty = "Medium";
    } else {
      titleEn = "Deshi Bhuna Chicken Masala";
      titleBn = "দেশি স্টাইল ভুনা চিকেন";
      taglineEn = "Rich caramelized onion gravy with juicy chicken cuts and warm spices.";
      taglineBn = "ক্যারামেলাইজড পেঁয়াজ ও গরম মসলার ঝাঁঝে তৈরি দেশি ভুনা চিকেন।";
      cuisine = "Bangladeshi";
      cookTime = 22;
      baseCalories = 460;
      baseProtein = 40;
      baseCarbs = 14;
      baseFats = 22;
      difficulty = "Medium";
    }

    generatedIngredients.push({
      name: { en: "Chicken (Diced / Cutlets)", bn: "চিকেন টুকরো" },
      quantity: 400 * (servings / 2),
      unit: { en: "grams", bn: "গ্রাম" },
      notes: { en: "Skinless boneless preferred", bn: "হাড়ছাড়া টুকরো ভালো" },
    });
  }
  // Scenario 2: Egg centric
  else if (hasEgg) {
    if (hasRice) {
      titleEn = "High-Protein Wok Egg Fried Rice";
      titleBn = "হাই-প্রোটিন এগ ফ্রাইড রাইস";
      taglineEn = "Quick wok-tossed rice with fluffy scrambled eggs, garlic, and scallions.";
      taglineBn = "ডিমের স্ক্র্যাম্বল, রসুন ও সয়া সসে ভাজা ঝটপট ফ্রাইড রাইস।";
      cuisine = "Asian Fusion";
      cookTime = 12;
      baseCalories = 420;
      baseProtein = 24;
      baseCarbs = 54;
      baseFats = 12;
    } else if (hasTomato) {
      titleEn = "Skillet Spiced Shakshuka with Jammy Eggs";
      titleBn = "টমেটো গ্রেভিতে স্পাইসি শাকশুকা ডিম";
      taglineEn = "Poached eggs nestled in a simmered sweet pepper and spiced tomato sauce.";
      taglineBn = "টমেটো ও জিরা-মরিচের মিষ্টি গ্রেভিতে নরম পোচ করা ডিম।";
      cuisine = "Mediterranean";
      cookTime = 14;
      baseCalories = 320;
      baseProtein = 20;
      baseCarbs = 16;
      baseFats = 18;
    } else {
      titleEn = "Golden Deshi Masala Egg Omelette Bhaji";
      titleBn = "গোল্ডেন মশলা এগ ভাজি";
      taglineEn = "Whisked eggs seared with onions, green chilies, and fragrant herbs.";
      taglineBn = "পেঁয়াজ, কাঁচা মরিচ ও ধনেপাতায় সোনালী ভাজা সুস্বাদু অমলেট।";
      cuisine = "Bangladeshi";
      cookTime = 8;
      baseCalories = 290;
      baseProtein = 22;
      baseCarbs = 6;
      baseFats = 19;
    }

    generatedIngredients.push({
      name: { en: "Farm Eggs", bn: "ডিম" },
      quantity: 3 * (servings / 2),
      unit: { en: "pieces", bn: "টি" },
    });
  }
  // Scenario 3: Fish centric
  else if (hasFish) {
    titleEn = "Pan-Seared Spiced Mustard Fish Fillet";
    titleBn = "সরিষা মশলায় প্যান-সিয়ার্ড মাছ";
    taglineEn = "Crispy skin fish fillets in a pungent deshi mustard reduction.";
    taglineBn = "মচমচে চামড়াসহ সরিষার ঝাঁঝালো গ্রেভিতে রান্না করা তাজা মাছ।";
    cuisine = "Bangladeshi";
    cookTime = 14;
    baseCalories = 380;
    baseProtein = 34;
    baseCarbs = 4;
    baseFats = 24;

    generatedIngredients.push({
      name: { en: "Fresh Fish Steaks / Fillets", bn: "তাজা মাছের ফিলে" },
      quantity: 350 * (servings / 2),
      unit: { en: "grams", bn: "গ্রাম" },
    });
  }
  // Scenario 4: Pasta centric
  else if (hasPasta) {
    titleEn = hasMushroom
      ? "Creamy Garlic Parmesan Mushroom Pasta"
      : "15-Minute Aglio e Olio Garlic Pasta";
    titleBn = hasMushroom
      ? "ক্রিমি গার্লিক মাশরুম পাস্তা"
      : "১৫-মিনিট অলিভ অয়েল ও রসুন পাস্তা";
    taglineEn = "Silky pasta tossed in a velvety garlic emulsion with fresh herbs.";
    taglineBn = "রসুনের সুবাস এবং চিজি সসে মাখানো সুস্বাদু ইতালিয়ান পাস্তা।";
    cuisine = "Italian";
    cookTime = 15;
    baseCalories = 510;
    baseProtein = 16;
    baseCarbs = 68;
    baseFats = 20;

    generatedIngredients.push({
      name: { en: "Pasta (Fettuccine / Penne)", bn: "পাস্তা" },
      quantity: 200 * (servings / 2),
      unit: { en: "grams", bn: "গ্রাম" },
    });
  }
  // Scenario 5: Lentil / Vegetarian
  else if (hasLentils) {
    titleEn = "Golden Garlic Tarka Dal & Rice Bowl";
    titleBn = "রসুন ফোড়নে ডাল তড়কা ও ভাত";
    taglineEn = "Wholesome simmered lentils tempered with cumin, garlic, and dried chilies.";
    taglineBn = "জিরা, রসুন ও শুকনা মরিচের বাগারে তৈরি স্বাস্থ্যকর ডাল।";
    cuisine = "Bangladeshi";
    cookTime = 18;
    baseCalories = 360;
    baseProtein = 18;
    baseCarbs = 58;
    baseFats = 8;

    generatedIngredients.push({
      name: { en: "Red or Yellow Lentils", bn: "মুসুর বা মুগ ডাল" },
      quantity: 1 * (servings / 2),
      unit: { en: "cup", bn: "কাপ" },
    });
  }
  // Scenario 6: Paneer / Tofu
  else if (hasPaneer) {
    titleEn = "Crispy Chili Garlic Paneer Skillet";
    titleBn = "চিলি গার্লিক পনির ফ্রাই";
    taglineEn = "Golden pan-crisped paneer cubes tossed in a sweet-spicy garlic glaze.";
    taglineBn = "মচমচে পনির কিউব এবং রসুনের মিষ্টি-ঝাল সসে তৈরি খাবার।";
    cuisine = "Indo-Chinese";
    cookTime = 12;
    baseCalories = 430;
    baseProtein = 26;
    baseCarbs = 18;
    baseFats = 28;

    generatedIngredients.push({
      name: { en: "Paneer or Firm Tofu", bn: "পনির বা টোফু" },
      quantity: 250 * (servings / 2),
      unit: { en: "grams", bn: "গ্রাম" },
    });
  }
  // Fallback / Vegetarian Pantry Hash
  else {
    titleEn = "Crispy Golden Potato & Onion Hash";
    titleBn = "মচমচে গোল্ডেন আলু ও পেঁয়াজ ভাজি";
    taglineEn = "Crisp skillet-toasted potatoes with caramelized onions and warming spices.";
    taglineBn = "ক্যারামেলাইজড পেঁয়াজ ও গরম মসলায় ভাজা মচমচে আলু ভাজি।";
    cuisine = "Comfort";
    cookTime = 15;
    baseCalories = 310;
    baseProtein = 8;
    baseCarbs = 48;
    baseFats = 12;

    generatedIngredients.push({
      name: { en: "Potatoes (Cubed / Shredded)", bn: "আলু কিউব" },
      quantity: 3 * (servings / 2),
      unit: { en: "medium", bn: "টি" },
    });
  }

  // Add supplementary pantry items based on available or common ingredients
  if (hasOnion || generatedIngredients.length < 5) {
    generatedIngredients.push({
      name: { en: "Sliced Onions", bn: "পেঁয়াজ কুচি" },
      quantity: 1 * (servings / 2),
      unit: { en: "medium", bn: "টি" },
    });
  }
  if (hasGarlic || generatedIngredients.length < 5) {
    generatedIngredients.push({
      name: { en: "Fresh Garlic (Minced)", bn: "রসুন কুচি" },
      quantity: 4,
      unit: { en: "cloves", bn: "কোয়া" },
    });
  }
  if (hasTomato) {
    generatedIngredients.push({
      name: { en: "Tomatoes (Diced)", bn: "টমেটো কুচি" },
      quantity: 1.5 * (servings / 2),
      unit: { en: "pieces", bn: "টি" },
    });
  }
  if (hasMushroom && !generatedIngredients.some((i) => i.name.en.includes("Mushroom"))) {
    generatedIngredients.push({
      name: { en: "Sliced Mushrooms", bn: "মাশরুম কুচি" },
      quantity: 150 * (servings / 2),
      unit: { en: "grams", bn: "গ্রাম" },
    });
  }

  generatedIngredients.push({
    name: { en: "Cooking Oil / Butter / Ghee", bn: "তেল বা মাখন বা ঘি" },
    quantity: 2,
    unit: { en: "tbsp", bn: "টেবিল চামচ" },
  });
  generatedIngredients.push({
    name: { en: "Chef Spice Blend (Salt, Pepper, Cumin/Turmeric)", bn: "লবণ, গোলমরিচ ও জিরার গুঁড়া" },
    quantity: 1.5,
    unit: { en: "tsp", bn: "চা চামচ" },
  });

  // Steps
  steps.push({
    step_number: 1,
    instruction: {
      en: "Prep all ingredients: mince the aromatics (garlic and onions) and cut main proteins or vegetables into uniform bite-sized pieces for even cooking.",
      bn: "সব উপকরণ প্রস্তুত করুন: রসুন ও পেঁয়াজ মিহি কুচি করুন এবং মাংস বা সবজি সমান আকারে কেটে নিন যাতে একই সময়ে সেদ্ধ হয়।",
    },
    tip: {
      en: "Uniform cuts ensure no pieces burn while others are undercooked.",
      bn: "সমান আকারে কাটলে কিছু পুড়ে যাওয়া বা কাঁচা থাকার ঝুঁকি থাকে না।",
    },
  });

  steps.push({
    step_number: 2,
    instruction: {
      en: "Heat cooking oil or butter in a heavy skillet or pan over medium-high heat. Add aromatics and sauté for 3 minutes until translucent and intensely fragrant.",
      bn: "ভারী প্যানে তেল বা মাখন গরম করে মাঝারি-উচ্চ আঁচে পেঁয়াজ ও রসুন ৩ মিনিট সুগন্ধ ছড়ানো পর্যন্ত ভাজুন।",
    },
    timerMinutes: 3,
  });

  steps.push({
    step_number: 3,
    instruction: {
      en: "Add the primary ingredients and ground spices. Sear undisturbed for 4 minutes to achieve deep golden caramelization and locked-in flavors.",
      bn: "প্রধান উপকরণ ও গুঁড়া মসলা যোগ করুন। ৪ মিনিট না নেড়ে রেখে একপাশ সোনালী ও মচমচে হতে দিন।",
    },
    timerMinutes: 4,
    tip: {
      en: "Resist the urge to stir constantly; let the pan create flavorful crusting.",
      bn: "অনবরত না নেড়ে প্যানের নিচে সোনালী ক্রাস্ট তৈরি হতে দিন।",
    },
  });

  steps.push({
    step_number: 4,
    instruction: {
      en: "Turn down heat to medium-low, cover pan, and let ingredients simmer in their own savory juices for 6 minutes until tender and cooked through.",
      bn: "আঁচ কমিয়ে ঢাকনা দিয়ে ঢেকে দিন এবং ৬ মিনিট হালকা আঁচে নিজস্ব রসে সেদ্ধ হতে দিন।",
    },
    timerMinutes: 6,
  });

  steps.push({
    step_number: 5,
    instruction: {
      en: "Uncover, turn heat to high for 1 minute to reduce any excess liquid into a glossy coating. Season with black pepper and fresh green chili. Serve piping hot!",
      bn: "ঢাকনা খুলে উচ্চ আঁচে ১ মিনিট নেড়ে ঝোল মাখামাখা চকচকে করে নিন। গোলমরিচ ও কাঁচা মরিচ ছড়িয়ে গরম গরম পরিবেশন করুন!",
    },
    timerMinutes: 1,
  });

  // Substitutions
  substitutions.push({
    ingredient: { en: "Butter / Ghee", bn: "মাখন / ঘি" },
    substitute: { en: "Mustard oil or Olive oil", bn: "সরিষার তেল বা অলিভ অয়েল" },
    reason: { en: "Provides healthy plant fats with distinct appetizing aroma", bn: "হৃদবান্ধব ফ্যাট এবং চমৎকার সুবাস যোগায়" },
  });

  substitutions.push({
    ingredient: { en: "Green Chili", bn: "কাঁচা মরিচ" },
    substitute: { en: "Crushed red pepper flakes or black pepper", bn: "শুকনা মরিচ গুঁড়া বা গোলমরিচ" },
    reason: { en: "Gentle warming heat without altering moisture", bn: "ঝালের ভারসাম্য নিয়ন্ত্রণে রাখে" },
  });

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
    macros: {
      calories: Math.round(baseCalories * (servings / 2)),
      protein: Math.round(baseProtein * (servings / 2)),
      carbs: Math.round(baseCarbs * (servings / 2)),
      fats: Math.round(baseFats * (servings / 2)),
    },
    ingredients: generatedIngredients,
    steps,
    substitutions,
    chefTips: {
      en: "Always taste for salt right before turning off the heat, and let hot meats or eggs rest 2 minutes before slicing to retain moisture.",
      bn: "চুলা বন্ধ করার ঠিক আগে লবণ পরখ করুন, এবং মাংস বা ডিম কাটার আগে ২ মিনিট বিশ্রাম দিন যাতে রসালো ভাব অটুট থাকে।",
    },
    isAiGenerated: true,
    createdAt: new Date().toISOString(),
  };
}
