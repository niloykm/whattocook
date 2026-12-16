import { Recipe, Ingredient, Step, Substitution, ScoredRecipe, FilterParams, DecisionMode } from "@/types/culinary";
import { SEED_RECIPES } from "./recipesSeedData";

// Enhanced canonical recipes dataset
export const RECIPES: Recipe[] = [
  ...SEED_RECIPES.map((r) => {
    const totalTime = (r.prep_time || 0) + (r.cook_time || 0);
    const tags = [...r.tags];
    if (totalTime <= 20 && !tags.includes("Under 20 Min")) tags.push("Under 20 Min");
    if (r.macros.protein >= 20 && !tags.includes("High Protein")) tags.push("High Protein");
    if (["Bangladeshi", "Indian", "Bengali"].includes(r.cuisine) && !tags.includes("Desi")) tags.push("Desi");
    if (
      ["bhuna-khichuri", "dal-tadka", "garlic-herb-chicken", "high-protein-egg-fried-rice", "creamy-mushroom-pasta", "shakshuka-poached-eggs", "teriyaki-chicken-stirfry", "golden-masala-omelette"].includes(r.slug) &&
      !tags.includes("One-Pot")
    ) {
      tags.push("One-Pot");
    }

    return {
      id: r.id,
      slug: r.slug,
      title: r.title,
      title_en: r.title_en,
      title_bn: r.title_bn,
      description: r.description,
      image: r.image,
      cuisine: r.cuisine,
      category: r.category,
      foodCategory: r.foodCategory,
      difficulty: r.difficulty as "Easy" | "Medium" | "Hard",
      prep_time: r.prep_time,
      cook_time: r.cook_time,
      servings: r.servings,
      spiceLevel: r.spiceLevel,
      macros: r.macros,
      ingredients: r.ingredients.map((ing) => ({
        name: ing.name,
        name_en: ing.name_en,
        name_bn: ing.name_bn,
        quantity: ing.quantity,
        unit_en: ing.unit_en,
        unit_bn: ing.unit_bn,
        category: (ing.category?.toLowerCase() || "staple") as any,
        notes: ing.notes,
        essential: ing.essential ?? true,
      })),
      steps: r.steps.map((st) => ({
        step_number: st.step_number,
        instruction: st.instruction,
        instruction_en: st.instruction_en,
        instruction_bn: st.instruction_bn,
        timerMinutes: st.timerMinutes,
        tip: st.tip,
      })),
      substitutions: r.substitutions,
      tags,
      createdAt: r.createdAt,
    };
  }),

  // Recipe 17: One-Pan Lemon Herb Chicken & Roasted Potatoes
  {
    id: 17,
    slug: "one-pan-lemon-herb-chicken-potatoes",
    title: {
      en: "One-Pan Lemon Garlic Chicken & Potatoes",
      bn: "ওয়ান-প্যান লেমন গার্লিক চিকেন ও রোস্টেড আলু",
    },
    title_en: "One-Pan Lemon Garlic Chicken & Potatoes",
    title_bn: "ওয়ান-প্যান লেমন গার্লিক চিকেন ও রোস্টেড আলু",
    description: {
      en: "Tender, crispy-skinned chicken thighs and golden potato wedges baked in one pan with crushed garlic, olive oil, and rosemary.",
      bn: "রসুনের সুগন্ধ, অলিভ অয়েল ও লেবুর রসে একই প্যানে সোনালী করে বেক করা ক্রিস্পি চিকেন এবং আলু।",
    },
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1200&q=80",
    cuisine: "Mediterranean",
    category: "One-Pan Dinners",
    foodCategory: "Dinner",
    difficulty: "Easy",
    prep_time: 10,
    cook_time: 20,
    servings: 4,
    spiceLevel: { en: "Mild", bn: "মৃদু ঝাল" },
    macros: { calories: 490, protein: 38, carbs: 28, fats: 22 },
    tags: ["One-Pot", "High Protein", "Gluten-Free", "Comfort", "Dinner"],
    createdAt: "2026-01-11T10:00:00Z",
    ingredients: [
      {
        name: { en: "Chicken Thighs or Breast", bn: "চিকেন থাই বা ব্রেস্ট" },
        name_en: "Chicken",
        name_bn: "চিকেন",
        quantity: 500,
        unit_en: "g",
        unit_bn: "গ্রাম",
        category: "protein",
        essential: true,
      },
      {
        name: { en: "Baby Potatoes or Cubed Potatoes", bn: "ছোট আলু বা টুকরো আলু" },
        name_en: "Potato",
        name_bn: "আলু",
        quantity: 3,
        unit_en: "medium",
        unit_bn: "টি মাঝারি",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Garlic Cloves (Minced)", bn: "রসুন কুচি" },
        name_en: "Garlic",
        name_bn: "রসুন",
        quantity: 6,
        unit_en: "cloves",
        unit_bn: "কোয়া",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Olive Oil or Ghee", bn: "অলিভ অয়েল বা ঘি" },
        name_en: "Ghee",
        name_bn: "ঘি",
        quantity: 2,
        unit_en: "tbsp",
        unit_bn: "টেবিল চামচ",
        category: "seasoning",
      },
      {
        name: { en: "Lemon Juice & Zest", bn: "লেবুর রস ও খোসা গুঁড়া" },
        name_en: "Lemon",
        name_bn: "লেবু",
        quantity: 1,
        unit_en: "whole",
        unit_bn: "টি",
        category: "seasoning",
      },
      {
        name: { en: "Black Pepper & Salt", bn: "গোলমরিচ ও লবণ" },
        name_en: "Salt",
        name_bn: "লবণ",
        quantity: 1,
        unit_en: "tsp",
        unit_bn: "চা চামচ",
        category: "seasoning",
      },
    ],
    steps: [
      {
        step_number: 1,
        instruction: {
          en: "Season chicken and cubed potatoes in a single skillet or baking tray with olive oil, minced garlic, lemon juice, salt, and black pepper.",
          bn: "একটি প্যান বা বেকিং ট্রেতে চিকেন ও আলু নিয়ে অলিভ অয়েল, রসুন কুচি, লেবুর রস, লবণ ও গোলমরিচ দিয়ে ভালোভাবে মেখে নিন।",
        },
        instruction_en: "Season chicken and potatoes in a skillet with olive oil, garlic, lemon, and spices.",
        instruction_bn: "চিকেন ও আলু রসুন, অলিভ অয়েল এবং লেবুর রসে মেখে নিন।",
        timerMinutes: 3,
      },
      {
        step_number: 2,
        instruction: {
          en: "Sear in a hot skillet on medium-high for 6 minutes each side until the chicken develops a deep golden crust and potatoes begin to tenderize.",
          bn: "মাঝারি-উচ্চ তাপে প্রতি পাশ ৬ মিনিট করে ভেজে নিন যাতে চিকেনের চামড়া ক্রিস্পি সোনালী হয় এবং আলু নরম হতে শুরু করে।",
        },
        instruction_en: "Sear for 6 minutes on each side until deeply golden and crispy.",
        instruction_bn: "প্রতি পাশ ৬ মিনিট ভেজে নিন।",
        timerMinutes: 12,
      },
      {
        step_number: 3,
        instruction: {
          en: "Cover pan with lid on low heat for 8 minutes to cook chicken thoroughly to 165°F and let potatoes absorb the savory garlic juices.",
          bn: "ঢাকনা দিয়ে কম আঁচে ৮ মিনিট রান্না করুন যাতে চিকেনের ভেতর পর্যন্ত সিদ্ধ হয় এবং আলু রসুনের জুস টেনে নরম তুলতুলে হয়ে যায়।",
        },
        instruction_en: "Cover on low heat for 8 minutes until chicken is tender and potatoes are fork-tender.",
        instruction_bn: "ঢাকনা দিয়ে কম আঁচে ৮ মিনিট রাখুন।",
        timerMinutes: 8,
      },
    ],
    substitutions: [
      {
        ingredient: { en: "Olive Oil", bn: "অলিভ অয়েল" },
        substitute: { en: "Ghee / Mustard Oil", bn: "ঘি / সরিষার তেল" },
        reason: { en: "Gives a rich nutty aroma and crispier skin.", bn: "চমৎকার সুবাস ও ক্রিস্পি ভাব আনে।" },
      },
    ],
  },

  // Recipe 18: 15-Minute Garlic Butter Shrimp
  {
    id: 18,
    slug: "15-min-garlic-butter-shrimp",
    title: {
      en: "15-Minute Garlic Butter Pepper Shrimp",
      bn: "১৫ মিনিটের গার্লিক বাটার পেপার প্রন (চিংড়ি)",
    },
    title_en: "15-Minute Garlic Butter Pepper Shrimp",
    title_bn: "১৫ মিনিটের গার্লিক বাটার পেপার প্রন (চিংড়ি)",
    description: {
      en: "Juicy, succulent shrimp sautéed in browned garlic butter, crushed chili flakes, and a splash of lemon. Fast weeknight perfection.",
      bn: "রসুন-মাখনের সুগন্ধে সোনালী করে ভাজা রসালো চিংড়ি, সাথে কাঁচা মরিচ ও লেবুর মিষ্টি টক স্বাদ।",
    },
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80",
    cuisine: "Continental",
    category: "Seafood Quick Meals",
    foodCategory: "Quick Dinner",
    difficulty: "Easy",
    prep_time: 5,
    cook_time: 10,
    servings: 2,
    spiceLevel: { en: "Medium", bn: "মাঝারি ঝাল" },
    macros: { calories: 340, protein: 32, carbs: 4, fats: 18 },
    tags: ["Under 20 Min", "One-Pot", "High Protein", "Keto", "Quick", "Dinner"],
    createdAt: "2026-01-11T10:00:00Z",
    ingredients: [
      {
        name: { en: "Prawns / Shrimp (Peeled)", bn: "খোসা ছাড়ানো চিংড়ি" },
        name_en: "Fish",
        name_bn: "মাছ",
        quantity: 350,
        unit_en: "g",
        unit_bn: "গ্রাম",
        category: "protein",
        essential: true,
      },
      {
        name: { en: "Garlic (Thinly Sliced)", bn: "রসুন কুচি" },
        name_en: "Garlic",
        name_bn: "রসুন",
        quantity: 6,
        unit_en: "cloves",
        unit_bn: "কোয়া",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Butter or Ghee", bn: "মাখন বা ঘি" },
        name_en: "Ghee",
        name_bn: "ঘি",
        quantity: 2,
        unit_en: "tbsp",
        unit_bn: "টেবিল চামচ",
        category: "seasoning",
        essential: true,
      },
      {
        name: { en: "Green Chili / Chili Flakes", bn: "কাঁচা মরিচ বা চিলি ফ্লেক্স" },
        name_en: "Chili",
        name_bn: "মরিচ",
        quantity: 1,
        unit_en: "tsp",
        unit_bn: "চা চামচ",
        category: "seasoning",
      },
      {
        name: { en: "Lemon Juice", bn: "লেবুর রস" },
        name_en: "Lemon",
        name_bn: "লেবু",
        quantity: 1,
        unit_en: "tbsp",
        unit_bn: "টেবিল চামচ",
        category: "seasoning",
      },
    ],
    steps: [
      {
        step_number: 1,
        instruction: {
          en: "Melt butter or ghee in a skillet over medium heat. Sauté sliced garlic until fragrant and lightly golden (about 1 minute).",
          bn: "প্যানে মাখন বা ঘি গরম করে কাটা রসুন ১ মিনিট হালকা সোনালী ও সুগন্ধি হওয়া পর্যন্ত ভাজুন।",
        },
        instruction_en: "Sauté garlic in melted butter until fragrant.",
        instruction_bn: "মাখনে রসুন ১ মিনিট ভাজুন।",
        timerMinutes: 1,
      },
      {
        step_number: 2,
        instruction: {
          en: "Add cleaned shrimp in a single layer. Cook without moving for 2 minutes, then flip and cook 2 minutes more until pink and opaque.",
          bn: "চিংড়িগুলো প্যানে সমানভাবে ছড়িয়ে দিন। ২ মিনিট না নেড়ে ভাজুন, তারপর উল্টে আরও ২ মিনিট ভাজুন যতক্ষণ না গোলাপি হয়।",
        },
        instruction_en: "Sear shrimp for 2 minutes each side until pink and curled.",
        instruction_bn: "প্রতি পাশ ২ মিনিট ভাজুন।",
        timerMinutes: 4,
      },
      {
        step_number: 3,
        instruction: {
          en: "Toss with chili flakes and fresh lemon juice. Turn off heat and serve immediately.",
          bn: "চিলি ফ্লেক্স ও তাজা লেবুর রস ছড়িয়ে টস করে নামিয়ে নিন।",
        },
        instruction_en: "Toss with lemon and chili, remove from heat.",
        instruction_bn: "লেবুর রস ও মরিচ দিয়ে নামিয়ে নিন।",
        timerMinutes: 1,
      },
    ],
    substitutions: [
      {
        ingredient: { en: "Prawns / Shrimp", bn: "চিংড়ি" },
        substitute: { en: "Fish Fillet Cubes / Chicken Breast", bn: "মাছের ফিলে বা চিকেন ব্রেস্ট" },
        reason: { en: "Cooks fast in the same garlic butter base.", bn: "একইভাবে রসুনের মাখনে দ্রুত তৈরি করা যায়।" },
      },
    ],
  },

  // Recipe 19: Authentic Bengali Rui Macher Jhol
  {
    id: 19,
    slug: "bengali-rui-macher-jhol",
    title: {
      en: "Homestyle Bengali Rui Macher Jhol (Fish Curry)",
      bn: "বাঙালির ঘরোয়া রুই মাছের ঝোল",
    },
    title_en: "Homestyle Bengali Rui Macher Jhol (Fish Curry)",
    title_bn: "বাঙালির ঘরোয়া রুই মাছের ঝোল",
    description: {
      en: "Light and fragrant everyday Bengali fish curry cooked with potato wedges, fresh tomato, roasted cumin, and mustard oil.",
      bn: "আলু, টমেটো, কাঁচা মরিচ ও ভাজা জিরার হালকা ও পুষ্টিকর চিরায়ত বাঙালি রুই মাছের পাতলা ঝোল।",
    },
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80",
    cuisine: "Bangladeshi",
    category: "Bangladeshi Classics",
    foodCategory: "Lunch",
    difficulty: "Easy",
    prep_time: 10,
    cook_time: 15,
    servings: 3,
    spiceLevel: { en: "Medium", bn: "মাঝারি ঝাল" },
    macros: { calories: 380, protein: 34, carbs: 24, fats: 14 },
    tags: ["Desi", "Classic", "Comfort", "High Protein", "Gluten-Free", "Under 20 Min"],
    createdAt: "2026-01-11T10:00:00Z",
    ingredients: [
      {
        name: { en: "Rui / Fish Steaks", bn: "রুই বা কার্প মাছ" },
        name_en: "Fish",
        name_bn: "মাছ",
        quantity: 4,
        unit_en: "pieces",
        unit_bn: "টুকরো",
        category: "protein",
        essential: true,
      },
      {
        name: { en: "Potato (Lengthwise Sliced)", bn: "লম্বা করে কাটা আলু" },
        name_en: "Potato",
        name_bn: "আলু",
        quantity: 2,
        unit_en: "medium",
        unit_bn: "টি",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Tomato (Wedges)", bn: "টমেটো ফালি" },
        name_en: "Tomato",
        name_bn: "টমেটো",
        quantity: 1,
        unit_en: "medium",
        unit_bn: "টি",
        category: "staple",
      },
      {
        name: { en: "Mustard Oil", bn: "সরিষার তেল" },
        name_en: "Mustard Oil",
        name_bn: "সরিষার তেল",
        quantity: 2,
        unit_en: "tbsp",
        unit_bn: "টেবিল চামচ",
        category: "seasoning",
        essential: true,
      },
      {
        name: { en: "Cumin Seeds & Ground Cumin", bn: "গোটা জিরা ও জিরা গুঁড়া" },
        name_en: "Cumin",
        name_bn: "জিরা",
        quantity: 1,
        unit_en: "tsp",
        unit_bn: "চা চামচ",
        category: "seasoning",
      },
      {
        name: { en: "Green Chili & Turmeric", bn: "কাঁচা মরিচ ও হলুদ গুঁড়া" },
        name_en: "Chili",
        name_bn: "মরিচ",
        quantity: 3,
        unit_en: "pieces",
        unit_bn: "টি",
        category: "seasoning",
      },
    ],
    steps: [
      {
        step_number: 1,
        instruction: {
          en: "Rub fish with turmeric and salt. Pan-fry in mustard oil for 3 minutes each side until lightly golden, then set aside.",
          bn: "মাছের টুকরো হলুদ ও লবণ মেখে সরিষার তেলে দুই পাশ ৩ মিনিট হালকা সোনালী করে ভেজে তুলে রাখুন।",
        },
        instruction_en: "Pan-fry fish steaks in mustard oil for 3 minutes each side.",
        instruction_bn: "মাছ তেলে ৩ মিনিট ভেজে তুলে রাখুন।",
        timerMinutes: 6,
      },
      {
        step_number: 2,
        instruction: {
          en: "In the remaining oil, temper cumin seeds. Add potato wedges, turmeric, cumin powder, and sliced tomato. Sauté for 4 minutes.",
          bn: "একই তেলে গোটা জিরা ফোড়ন দিয়ে আলু, হলুদ, জিরা গুঁড়া ও টমেটো দিয়ে ৪ মিনিট কষিয়ে নিন।",
        },
        instruction_en: "Temper cumin and sauté potatoes with spices for 4 minutes.",
        instruction_bn: "জিরা ফোড়ন দিয়ে আলু ও মসলা ৪ মিনিট কষান।",
        timerMinutes: 4,
      },
      {
        step_number: 3,
        instruction: {
          en: "Add 1.5 cups warm water, bring to a simmer, add fried fish and green chilies. Cover and cook 7 minutes until potatoes are soft.",
          bn: "দেড় কাপ গরম পানি দিয়ে ঝোল ফুটলে মাছ ও কাঁচা মরিচ দিয়ে ঢাকনা দিন। ৭ মিনিট রান্না করুন যতক্ষণ না আলু নরম হয়।",
        },
        instruction_en: "Simmer with water, fish, and chilies for 7 minutes.",
        instruction_bn: "পানি ও মাছ দিয়ে ৭ মিনিট ফুটিয়ে নামিয়ে নিন।",
        timerMinutes: 7,
      },
    ],
    substitutions: [
      {
        ingredient: { en: "Rui Fish", bn: "রুই মাছ" },
        substitute: { en: "Tilapia, Salmon, or Katla", bn: "তেলাপিয়া, স্যামন বা কাতলা" },
        reason: { en: "Any firm white or freshwater fish works wonderfully.", bn: "যেকোনো মিষ্টি পানির মাছ দিয়ে সহজে রান্না সম্ভব।" },
      },
    ],
  },

  // Recipe 20: Quick One-Pot Tomato Basil Garlic Penne
  {
    id: 20,
    slug: "quick-one-pot-tomato-basil-pasta",
    title: {
      en: "One-Pot Garlic & Tomato Basil Penne",
      bn: "ওয়ান-পট গার্লিক ও টমেটো বেসিল পাস্তা",
    },
    title_en: "One-Pot Garlic & Tomato Basil Penne",
    title_bn: "ওয়ান-পট গার্লিক ও টমেটো বেসিল পাস্তা",
    description: {
      en: "Penne pasta cooked directly in a rich tomato, garlic, and olive oil broth in a single pot. Zero draining, incredible starch-thickened sauce.",
      bn: "আলাদা সেদ্ধ করা ছাড়া একই পাত্রে রসুন, টমেটো ও অলিভ অয়েলের সুস্বাদু সসে তৈরি ঝটপট পাস্তা।",
    },
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80",
    cuisine: "Italian",
    category: "Quick Pastas",
    foodCategory: "Dinner",
    difficulty: "Easy",
    prep_time: 5,
    cook_time: 12,
    servings: 2,
    spiceLevel: { en: "Mild", bn: "মৃদু ঝাল" },
    macros: { calories: 420, protein: 14, carbs: 68, fats: 11 },
    tags: ["One-Pot", "Under 20 Min", "Vegetarian", "Quick", "Dinner"],
    createdAt: "2026-01-11T10:00:00Z",
    ingredients: [
      {
        name: { en: "Penne or Fusilli Pasta", bn: "পাস্তা (পেনে বা ফুসিলি)" },
        name_en: "Pasta",
        name_bn: "পাস্তা",
        quantity: 200,
        unit_en: "g",
        unit_bn: "গ্রাম",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Chopped Tomatoes", bn: "টমেটো কুচি" },
        name_en: "Tomato",
        name_bn: "টমেটো",
        quantity: 2,
        unit_en: "ripe",
        unit_bn: "টি পাকা",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Garlic (Minced)", bn: "রসুন কুচি" },
        name_en: "Garlic",
        name_bn: "রসুন",
        quantity: 4,
        unit_en: "cloves",
        unit_bn: "কোয়া",
        category: "staple",
        essential: true,
      },
      {
        name: { en: "Onion (Finely Diced)", bn: "পেঁয়াজ কুচি" },
        name_en: "Onion",
        name_bn: "পেঁয়াজ",
        quantity: 1,
        unit_en: "small",
        unit_bn: "টি",
        category: "staple",
      },
      {
        name: { en: "Olive Oil", bn: "অলিভ অয়েল" },
        name_en: "Olive Oil",
        name_bn: "অলিভ অয়েল",
        quantity: 2,
        unit_en: "tbsp",
        unit_bn: "টেবিল চামচ",
        category: "seasoning",
      },
      {
        name: { en: "Chili Flakes & Salt", bn: "চিলি ফ্লেক্স ও লবণ" },
        name_en: "Chili",
        name_bn: "মরিচ",
        quantity: 1,
        unit_en: "tsp",
        unit_bn: "চা চামচ",
        category: "seasoning",
      },
      {
        name: { en: "Fresh Basil Leaves (Torn)", bn: "তাজা বেসিল পাতা" },
        name_en: "Basil",
        name_bn: "বেসিল",
        quantity: 0.25,
        unit_en: "cup",
        unit_bn: "কাপ",
        category: "seasoning",
      },
    ],
    steps: [
      {
        step_number: 1,
        instruction: {
          en: "In a wide saucepan, place uncooked pasta, chopped tomatoes, minced garlic, diced onion, olive oil, salt, chili flakes, and 2 cups of boiling water.",
          bn: "একটি চওড়া প্যানে কাঁচা পাস্তা, কাটা টমেটো, রসুন কুচি, পেঁয়াজ কুচি, অলিভ অয়েল, লবণ ও ২ কাপ ফুটন্ত পানি একসাথে দিন।",
        },
        instruction_en: "Combine uncooked pasta, tomatoes, garlic, onion, oil, and water in one pan.",
        instruction_bn: "পাস্তা, টমেটো, রসুন ও পানি একই পাত্রে নিন।",
        timerMinutes: 2,
      },
      {
        step_number: 2,
        instruction: {
          en: "Bring to a rolling boil over high heat. Cook stirring frequently for 9 to 10 minutes until water is absorbed into a glossy sauce and pasta is al dente.",
          bn: "উচ্চ আঁচে ফুটিয়ে ৯-১০ মিনিট ক্রমাগত নাড়তে থাকুন যাতে পাস্তার স্টার্চ সসকে ঘন ও চকচকে করে তোলে।",
        },
        instruction_en: "Boil for 9-10 minutes, stirring frequently until liquid becomes a velvety sauce.",
        instruction_bn: "১০ মিনিট নেড়ে রান্না করুন যতক্ষণ না সস ঘন হয়।",
        timerMinutes: 10,
      },
      {
        step_number: 3,
        instruction: {
          en: "Remove from heat, fold in torn fresh basil leaves and a drizzle of olive oil, and serve straight from the pan.",
          bn: "চুলা বন্ধ করে তাজা বেসিল পাতা ও সামান্য অলিভ অয়েল ছড়িয়ে গরম গরম পরিবেশন করুন।",
        },
        instruction_en: "Fold in fresh basil, drizzle with extra olive oil, and serve immediately.",
        instruction_bn: "বেসিল ও অলিভ অয়েল দিয়ে সাথে সাথে পরিবেশন করুন।",
        timerMinutes: 1,
      },
    ],
    substitutions: [
      {
        ingredient: { en: "Tomatoes", bn: "টমেটো" },
        substitute: { en: "Canned crushed tomatoes or passata", bn: "টমেটো পিউরি বা ক্যানড টমেটো" },
        reason: { en: "Creates an even richer red sauce.", bn: "আরও ঘন ও মসৃণ সস তৈরি করে।" },
      },
    ],
  },
];

// Synonyms map for culinary matching
const INGREDIENT_SYNONYMS: Record<string, string[]> = {
  egg: ["dim", "deem", "anda", "eggs", "ডিম"],
  chicken: ["murgi", "murghi", "morog", "chicken breast", "chicken thigh", "চিকেন", "মুরগি"],
  potato: ["aloo", "alu", "potatoes", "আলু"],
  rice: ["bhat", "chaal", "chal", "polao rice", "ভাত", "চাল"],
  lentils: ["dal", "daal", "dhal", "lentil", "মুসুর ডাল", "মুগ ডাল", "ডাল"],
  onion: ["peyaj", "piaz", "piyaj", "onions", "পেঁয়াজ"],
  garlic: ["roshun", "rosun", "রসুন"],
  ginger: ["ada", "আদা"],
  tomato: ["tomatoes", "টমেটো"],
  fish: ["mach", "maach", "ilish", "rui", "fish fillet", "মাছ"],
  shrimp: ["prawn", "prawns", "chingri", "চিংড়ি"],
  paneer: ["cheese", "cottage cheese", "পনির"],
  tofu: ["soybean curd", "টোফু"],
  pasta: ["noodles", "spaghetti", "macaroni", "penne", "fusilli", "পাস্তা"],
  spinach: ["palong", "palong shak", "পালং শাক"],
  beef: ["gorur mangsho", "meat", "গরুর মাংস"],
  mushroom: ["mushrooms", "মাশরুম"],
  chili: ["mirch", "morich", "green chili", "chili flakes", "কাঁচা মরিচ", "মরিচ"],
  butter: ["makhan", "মাখন"],
  ghee: ["clarified butter", "ঘি"],
  mustard: ["shorshe", "sorisa", "mustard oil", "সরিষা", "সর্ষে"],
  "mustard oil": ["mustard", "oil", "shorshe", "sorisa", "সরিষার তেল"],
  flour: ["atta", "maida", "moyda", "flour", "ময়দা", "আটা"],
  chickpeas: ["chana", "chhola", "ছোলা"],
  cumin: ["jeera", "jira", "জিরা"],
  "soy sauce": ["soy", "soya sauce", "সয়া সস"],
  lemon: ["lebu", "lime", "লেবু"],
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

  if (pNorm === rNorm || pNorm.includes(rNorm) || rNorm.includes(pNorm)) {
    return true;
  }

  for (const [key, aliases] of Object.entries(INGREDIENT_SYNONYMS)) {
    const keyMatchesPantry = pNorm === key || pNorm.includes(key) || aliases.some((a) => pNorm.includes(a));
    const keyMatchesRecipe = rNorm === key || rNorm.includes(key) || aliases.some((a) => rNorm.includes(a));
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
            missing: ing.name.en,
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
  const matchPercent = totalIngredients > 0 ? Math.round((matchedCount / totalIngredients) * 100) / 100 : 0;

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

  // First score all recipes by selected pantry items
  const scored = recipes.map((recipe) => scoreRecipeByPantry(recipe, selectedPantry));

  // Apply filters
  let filtered = scored.filter((item) => {
    const r = item.recipe;

    // Search query filter
    if (searchQuery && searchQuery.trim()) {
      const q = normalizeIngredient(searchQuery);
      const matchesTitle =
        normalizeIngredient(r.title_en).includes(q) ||
        normalizeIngredient(r.title_bn).includes(q) ||
        normalizeIngredient(r.cuisine).includes(q) ||
        r.tags.some((t) => normalizeIngredient(t).includes(q)) ||
        r.ingredients.some((ing) => normalizeIngredient(ing.name_en).includes(q) || normalizeIngredient(ing.name_bn).includes(q));
      if (!matchesTitle) return false;
    }

    // Time filter
    if (maxCookTime && r.prep_time + r.cook_time > maxCookTime) {
      return false;
    }

    // Mode filter
    if (mode === "quick-20") {
      const totalTime = r.prep_time + r.cook_time;
      if (totalTime > 25 && !r.tags.includes("Under 20 Min") && !r.tags.includes("15-Min") && !r.tags.includes("5-Min")) {
        return false;
      }
    } else if (mode === "one-pot") {
      const isOnePot = r.tags.includes("One-Pot") || r.tags.includes("One-Pan");
      if (!isOnePot) return false;
    } else if (mode === "comfort-desi") {
      const isDesi = ["Bangladeshi", "Indian", "Bengali"].includes(r.cuisine) || r.tags.includes("Desi") || r.tags.includes("Comfort");
      if (!isDesi) return false;
    } else if (mode === "high-protein") {
      if (r.macros.protein < 20 && !r.tags.includes("High Protein")) {
        return false;
      }
    }

    return true;
  });

  // Dynamic ranking
  if (selectedPantry.length > 0) {
    // Rank recipes matching 100% first, then highest match percent, then fewest missing items
    filtered.sort((a, b) => {
      // If one matches 100% and other doesn't
      if (a.matchPercent === 1 && b.matchPercent !== 1) return -1;
      if (b.matchPercent === 1 && a.matchPercent !== 1) return 1;

      // Higher match count first
      if (b.matchedCount !== a.matchedCount) {
        return b.matchedCount - a.matchedCount;
      }

      // Higher match percentage
      if (b.matchPercent !== a.matchPercent) {
        return b.matchPercent - a.matchPercent;
      }

      // Fewer missing items
      if (a.missingCount !== b.missingCount) {
        return a.missingCount - b.missingCount;
      }

      // Faster cook time
      return a.recipe.prep_time + a.recipe.cook_time - (b.recipe.prep_time + b.recipe.cook_time);
    });
  } else {
    // If no pantry items selected, sort by speed / popular appeal
    if (mode === "quick-20") {
      filtered.sort((a, b) => a.recipe.prep_time + a.recipe.cook_time - (b.recipe.prep_time + b.recipe.cook_time));
    } else if (mode === "high-protein") {
      filtered.sort((a, b) => b.recipe.macros.protein - a.recipe.macros.protein);
    } else {
      // Default natural order
      filtered.sort((a, b) => a.recipe.id - b.recipe.id);
    }
  }

  return filtered;
}

export interface PantryCategoryGroup {
  category: "Proteins" | "Pantry Staples" | "Seasoning / Sauces";
  category_bn: string;
  items: {
    id: string;
    name_en: string;
    name_bn: string;
    icon: string;
  }[];
}

export const FEATURED_PANTRY_CATEGORIES: PantryCategoryGroup[] = [
  {
    category: "Proteins",
    category_bn: "প্রোটিন",
    items: [
      { id: "Egg", name_en: "Eggs", name_bn: "ডিম", icon: "🥚" },
      { id: "Chicken", name_en: "Chicken", name_bn: "চিকেন", icon: "🍗" },
      { id: "Beef", name_en: "Beef", name_bn: "গরুর মাংস", icon: "🥩" },
      { id: "Lentils", name_en: "Lentils (Dal)", name_bn: "ডাল", icon: "🫘" },
      { id: "Paneer", name_en: "Paneer / Tofu", name_bn: "পনির", icon: "🧀" },
      { id: "Fish", name_en: "Fish / Prawns", name_bn: "মাছ", icon: "🐟" },
    ],
  },
  {
    category: "Pantry Staples",
    category_bn: "প্যান্ট্রি উপাদান",
    items: [
      { id: "Rice", name_en: "Rice", name_bn: "চাল", icon: "🍚" },
      { id: "Pasta", name_en: "Pasta", name_bn: "পাস্তা", icon: "🍝" },
      { id: "Potato", name_en: "Potatoes", name_bn: "আলু", icon: "🥔" },
      { id: "Onion", name_en: "Onion", name_bn: "পেঁয়াজ", icon: "🧅" },
      { id: "Garlic", name_en: "Garlic", name_bn: "রসুন", icon: "🧄" },
      { id: "Tomato", name_en: "Tomato", name_bn: "টমেটো", icon: "🍅" },
      { id: "Flour", name_en: "Flour (Atta/Maida)", name_bn: "ময়দা", icon: "🌾" },
    ],
  },
  {
    category: "Seasoning / Sauces",
    category_bn: "মসলা ও তেল",
    items: [
      { id: "Soy Sauce", name_en: "Soy Sauce", name_bn: "সয়া সস", icon: "🍶" },
      { id: "Chili", name_en: "Chili / Green Chili", name_bn: "মরিচ", icon: "🌶️" },
      { id: "Cumin", name_en: "Cumin", name_bn: "জিরা", icon: "🧂" },
      { id: "Mustard Oil", name_en: "Mustard Oil", name_bn: "সরিষার তেল", icon: "🫒" },
      { id: "Ghee", name_en: "Ghee / Butter", name_bn: "ঘি", icon: "🧈" },
    ],
  },
];
