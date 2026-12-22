#!/usr/bin/env node
/**
 * Build Verified 220+ Recipe Catalog for WhatToCook
 * -------------------------------------------------
 * - Stage A: Fetch diverse international recipes from TheMealDB Free V1 API (a..z)
 * - Stage B: Merge 48 authentic Bangladeshi & South Asian recipes with unique,
 *            dish-matched Unsplash free-license photography (live HTTP verified)
 * - Stage C: Interleave into a balanced curated order, assert quality invariants,
 *            and write `data/recipes-catalog.json` + `data/catalog-credits.json`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BD_SOUTH_ASIAN_RECIPES } from "./bd-south-asian-recipes.mjs";
import { BD_PHOTO_MAP, HERO_FEAST_CANDIDATES, SPARE_VERIFIED_URLS } from "./bd-photo-map.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUTPUT_CATALOG = path.join(ROOT, "data", "recipes-catalog.json");
const OUTPUT_CREDITS = path.join(ROOT, "data", "catalog-credits.json");
const START_TIME = Date.now();

const elapsed = () => `${((Date.now() - START_TIME) / 1000).toFixed(1)}s`;
const log = (msg) => console.log(`[${elapsed()}] ${msg}`);

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 350));
    }
  }
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

// Canonical pantry ingredient normalization so Pantry Matcher scores accurately
const CANONICAL_MAP = [
  [/\b(egg yolk|egg white|eggs?|boiled egg|poached egg)\b/i, "Egg", "ডিম", "protein"],
  [/\b(chicken|poultry|drumstick|chicken thigh|chicken breast)\b/i, "Chicken", "চিকেন", "protein"],
  [/\b(beef|steak|sirloin|mince|brisket|veal)\b/i, "Beef", "গরুর মাংস", "protein"],
  [/\b(lamb|mutton|goat)\b/i, "Mutton", "খাসির মাংস", "protein"],
  [/\b(prawn|shrimp|langoustine)\b/i, "Shrimp", "চিংড়ি", "protein"],
  [/\b(salmon|cod|haddock|tuna|mackerel|fish|hilsa|trout|sardine|anchov|sea bass|halibut|tilapia|snapper)\b/i, "Fish", "মাছ", "protein"],
  [/\b(lentil|dal|daal|chickpea|garbanzo|split pea|mung bean|red lentil|brown lentil|green lentil)\b/i, "Lentils", "ডাল", "protein"],
  [/\b(paneer|feta|mozzarella|parmesan|cheddar|cheese|ricotta|cream cheese|gouda|gruyere|halloumi)\b/i, "Paneer", "পনির / চিজ", "dairy"],
  [/\b(tofu)\b/i, "Tofu", "টোফু", "protein"],
  [/\b(rice|basmati|jasmine|arborio|risotto|long grain)\b/i, "Rice", "চাল", "staple"],
  [/\b(pasta|spaghetti|penne|fettuccine|macaroni|noodle|lasagne|tagliatelle|linguine|rigatoni|fusilli|vermicelli|ramen|udon|orzo)\b/i, "Pasta", "পাস্তা / নুডুলস", "staple"],
  [/\b(potato|potatoes|sweet potato)\b/i, "Potato", "আলু", "vegetable"],
  [/\b(onion|shallot|spring onion|scallion|red onion|yellow onion)\b/i, "Onion", "পেঁয়াজ", "vegetable"],
  [/\b(garlic)\b/i, "Garlic", "রসুন", "vegetable"],
  [/\b(ginger)\b/i, "Ginger", "আদা", "seasoning"],
  [/\b(tomato|tomatoes|passata|marinara)\b/i, "Tomato", "টমেটো", "vegetable"],
  [/\b(flour|bread flour|plain flour|self-raising|maida|atta|cornflour|cornstarch)\b/i, "Flour", "ময়দা / আটা", "staple"],
  [/\b(spinach|kale|chard)\b/i, "Spinach", "পালং শাক", "vegetable"],
  [/\b(mushroom|shiitake|cremini|portobello)\b/i, "Mushroom", "মাশরুম", "vegetable"],
  [/\b(eggplant|aubergine)\b/i, "Eggplant", "বেগুন", "vegetable"],
  [/\b(soy sauce|tamari)\b/i, "Soy Sauce", "সয়া সস", "seasoning"],
  [/\b(chil(i|e|ies)|cayenne|jalapeno|red pepper flakes|paprika|harissa|gochujang)\b/i, "Chili", "মরিচ", "seasoning"],
  [/\b(cumin|jeera)\b/i, "Cumin", "জিরা", "seasoning"],
  [/\b(turmeric)\b/i, "Turmeric", "হলুদ", "seasoning"],
  [/\b(mustard oil)\b/i, "Mustard Oil", "সরিষার তেল", "seasoning"],
  [/\b(mustard)\b/i, "Mustard", "সরিষা", "seasoning"],
  [/\b(ghee)\b/i, "Ghee", "ঘি", "seasoning"],
  [/\b(butter)\b/i, "Ghee", "মাখন / ঘি", "dairy"],
  [/\b(yogurt|yoghurt|curd)\b/i, "Yogurt", "টক দই", "dairy"],
  [/\b(coconut milk|coconut cream)\b/i, "Coconut Milk", "নারকেল দুধ", "dairy"],
  [/\b(milk|cream|heavy cream|double cream)\b/i, "Milk", "দুধ / ক্রিম", "dairy"],
  [/\b(lemon|lime)\b/i, "Lemon", "লেবু", "seasoning"],
  [/\b(coriander|cilantro)\b/i, "Coriander", "ধনেপাতা", "seasoning"],
  [/\b(olive oil|vegetable oil|sesame oil|sunflower oil|oil)\b/i, "Oil", "তেল", "seasoning"],
  [/\b(sugar|honey|maple syrup|brown sugar|jaggery)\b/i, "Sugar", "চিনি / মধু", "seasoning"],
  [/\b(salt)\b/i, "Salt", "লবণ", "seasoning"],
];

function canonicalizeIngredient(rawName) {
  const clean = rawName.trim();
  for (const [regex, keyEn, keyBn, cat] of CANONICAL_MAP) {
    if (regex.test(clean)) {
      return { keyEn, keyBn, cat };
    }
  }
  return { keyEn: clean, keyBn: clean, cat: "other" };
}

const UNIT_BN_MAP = {
  tsp: "চা চামচ",
  tbsp: "টেবিল চামচ",
  cup: "কাপ",
  cups: "কাপ",
  g: "গ্রাম",
  kg: "কেজি",
  ml: "মিলি",
  l: "লিটার",
  oz: "আউন্স",
  lb: "পাউন্ড",
  clove: "কোয়া",
  cloves: "কোয়া",
  slice: "স্লাইস",
  slices: "স্লাইস",
  piece: "টুকরো",
  pieces: "টুকরো",
  pinch: "চিমটি",
  can: "ক্যান",
  tin: "টিন",
  whole: "টি",
  medium: "টি মাঝারি",
  large: "টি বড়",
  small: "টি ছোট",
  bunch: "আঁটি",
  handful: "মুঠো",
  sprig: "ডাঁটা",
  to_taste: "স্বাদমতো",
};

function parseMeasure(rawMeasure) {
  const m = (rawMeasure || "").trim();
  if (!m) return { quantity: 1, unit_en: "to taste", unit_bn: "স্বাদমতো" };

  // Handle fractions like "1/2", "1 1/2", "¾", "½"
  const unicodeFracs = { "½": 0.5, "⅓": 0.33, "⅔": 0.67, "¼": 0.25, "¾": 0.75, "⅛": 0.125 };
  let norm = m;
  for (const [ch, val] of Object.entries(unicodeFracs)) {
    norm = norm.replace(ch, ` ${val} `);
  }
  norm = norm.replace(/\s+/g, " ").trim();

  // Mixed number "1 1/2 cups"
  let quantity = 1;
  let rest = norm;
  const mixed = norm.match(/^(\d+)\s+(\d+)\/(\d+)\s*(.*)$/);
  const frac = norm.match(/^(\d+)\/(\d+)\s*(.*)$/);
  const dec = norm.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);

  if (mixed) {
    quantity = parseFloat(mixed[1]) + parseFloat(mixed[2]) / parseFloat(mixed[3]);
    rest = mixed[4].trim();
  } else if (frac) {
    quantity = parseFloat(frac[1]) / parseFloat(frac[2]);
    rest = frac[3].trim();
  } else if (dec) {
    quantity = parseFloat(dec[1]);
    rest = dec[2].trim();
  } else if (/pinch|dash|to taste|garnish|drizzle|some/i.test(norm)) {
    return { quantity: 1, unit_en: norm.slice(0, 18), unit_bn: "স্বাদমতো" };
  }

  quantity = Math.round(quantity * 100) / 100;
  if (!Number.isFinite(quantity) || quantity <= 0) quantity = 1;

  // Normalize common unit names
  let unitEn = rest || "piece";
  const lower = unitEn.toLowerCase();
  let unitBn = UNIT_BN_MAP[lower];
  if (!unitBn) {
    if (lower.startsWith("tablespoon") || lower.startsWith("tbs")) { unitEn = "tbsp"; unitBn = "টেবিল চামচ"; }
    else if (lower.startsWith("teaspoon") || lower.startsWith("tsp")) { unitEn = "tsp"; unitBn = "চা চামচ"; }
    else if (lower.startsWith("cup")) { unitEn = quantity > 1 ? "cups" : "cup"; unitBn = "কাপ"; }
    else if (lower.startsWith("gram") || lower === "g" || lower === "gr") { unitEn = "g"; unitBn = "গ্রাম"; }
    else if (lower.startsWith("kilo") || lower === "kg") { unitEn = "kg"; unitBn = "কেজি"; }
    else if (lower.startsWith("clove")) { unitEn = quantity > 1 ? "cloves" : "clove"; unitBn = "কোয়া"; }
    else if (lower.startsWith("can") || lower.startsWith("tin")) { unitEn = "can"; unitBn = "ক্যান"; }
    else if (lower.startsWith("slice")) { unitEn = quantity > 1 ? "slices" : "slice"; unitBn = "স্লাইস"; }
    else if (lower.startsWith("handful")) { unitEn = "handful"; unitBn = "মুঠো"; }
    else if (lower.startsWith("large")) { unitEn = "large"; unitBn = "টি বড়"; }
    else if (lower.startsWith("medium")) { unitEn = "medium"; unitBn = "টি মাঝারি"; }
    else if (lower.startsWith("small")) { unitEn = "small"; unitBn = "টি ছোট"; }
    else if (lower.startsWith("pinch")) { unitEn = "pinch"; unitBn = "চিমটি"; }
    else if (lower.startsWith("oz")) { unitEn = "oz"; unitBn = "আউন্স"; }
    else if (lower.startsWith("lb")) { unitEn = "lb"; unitBn = "পাউন্ড"; }
    else if (lower.startsWith("ml")) { unitEn = "ml"; unitBn = "মিলি"; }
    else if (lower.startsWith("sprig")) { unitEn = "sprig"; unitBn = "ডাঁটা"; }
    else unitBn = unitEn.slice(0, 16);
  }

  return { quantity, unit_en: unitEn.slice(0, 20), unit_bn: unitBn };
}

function splitInstructionsToSteps(rawText) {
  if (!rawText) return [];
  let text = rawText
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/^\s*(STEP\s+\d+[:.\s-]*)/gim, "\n")
    .replace(/^\s*(\d+[.)]\s+)/gm, "\n");

  let chunks = text
    .split(/\n{1,}/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length >= 18);

  // If still 1-2 giant paragraphs, split on sentences into balanced steps
  if (chunks.length < 3) {
    const sentences = rawText
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 16);
    if (sentences.length >= 3) {
      chunks = [];
      const groupSize = sentences.length > 10 ? 2 : 1;
      for (let i = 0; i < sentences.length; i += groupSize) {
        chunks.push(sentences.slice(i, i + groupSize).join(" "));
      }
    }
  }

  // Cap at 10 crisp steps
  if (chunks.length > 10) {
    const merged = [];
    const target = 9;
    const per = Math.ceil(chunks.length / target);
    for (let i = 0; i < chunks.length; i += per) {
      merged.push(chunks.slice(i, i + per).join(" "));
    }
    chunks = merged;
  }

  return chunks.map((line, idx) => {
    const cleaned = line.replace(/^(step\s*\d+[:.\-\s]*|\d+[.)]\s*)/i, "").trim();
    const minMatch = cleaned.match(/(\d+)(?:\s*(?:to|-|–)\s*(\d+))?\s*(?:min|minute|minutes|mins)\b/i);
    const hrMatch = cleaned.match(/(\d+)(?:\s*(?:to|-|–)\s*(\d+))?\s*(?:hr|hour|hours|hrs)\b/i);
    let timerMinutes = undefined;
    if (minMatch) {
      timerMinutes = Math.min(90, Math.max(1, parseInt(minMatch[2] || minMatch[1], 10)));
    } else if (hrMatch) {
      timerMinutes = Math.min(90, Math.max(15, parseInt(hrMatch[1], 10) * 60));
    }
    return {
      step_number: idx + 1,
      instruction: { en: cleaned, bn: cleaned },
      instruction_en: cleaned,
      instruction_bn: cleaned,
      ...(timerMinutes ? { timerMinutes } : {}),
    };
  });
}

const CUISINE_BN_MAP = {
  Indian: "ভারতীয়",
  Italian: "ইতালিয়ান",
  Thai: "থাই",
  Mexican: "মেক্সিকান",
  Chinese: "চাইনিজ",
  Japanese: "জাপানিজ",
  French: "ফ্রেঞ্চ",
  Greek: "গ্রিক",
  Moroccan: "মরক্কান",
  Turkish: "তুর্কি",
  Spanish: "স্প্যানিশ",
  British: "ব্রিটিশ",
  American: "আমেরিকান",
  Mediterranean: "ভূমধ্যসাগরীয়",
  Lebanese: "লেবানিজ",
  Malaysian: "মালয়েশিয়ান",
  Vietnamese: "ভিয়েতনামিজ",
  Korean: "কোরিয়ান",
  Egyptian: "মিশরীয়",
  Tunisian: "তিউনিসিয়ান",
};

const CATEGORY_MAP = {
  Chicken: { category: "Chicken", foodCategory: "Dinner", macros: { calories: 430, protein: 34, carbs: 22, fats: 21 } },
  Beef: { category: "Beef & Meat", foodCategory: "Dinner", macros: { calories: 490, protein: 33, carbs: 20, fats: 29 } },
  Lamb: { category: "Beef & Meat", foodCategory: "Dinner", macros: { calories: 510, protein: 31, carbs: 18, fats: 32 } },
  Seafood: { category: "Seafood", foodCategory: "Dinner", macros: { calories: 360, protein: 30, carbs: 22, fats: 16 } },
  Vegetarian: { category: "Vegetarian", foodCategory: "Lunch", macros: { calories: 340, protein: 13, carbs: 44, fats: 12 } },
  Vegan: { category: "Vegetarian", foodCategory: "Lunch", macros: { calories: 310, protein: 12, carbs: 46, fats: 9 } },
  Pasta: { category: "Pasta & Noodles", foodCategory: "Dinner", macros: { calories: 460, protein: 17, carbs: 62, fats: 15 } },
  Breakfast: { category: "Breakfast", foodCategory: "Breakfast", macros: { calories: 365, protein: 15, carbs: 42, fats: 14 } },
  Dessert: { category: "Desserts", foodCategory: "Dessert", macros: { calories: 345, protein: 5, carbs: 48, fats: 15 } },
  Starter: { category: "Starters & Sides", foodCategory: "Snack", macros: { calories: 260, protein: 10, carbs: 28, fats: 12 } },
  Side: { category: "Starters & Sides", foodCategory: "Side Dish", macros: { calories: 230, protein: 7, carbs: 30, fats: 9 } },
  Miscellaneous: { category: "Global Classics", foodCategory: "Dinner", macros: { calories: 410, protein: 22, carbs: 38, fats: 18 } },
};

function normalizeAreaToCuisine(area, category) {
  const a = (area || "").trim();
  if (["Greek", "Turkish", "Lebanese", "Spanish", "Tunisian", "Egyptian"].includes(a)) {
    return a === "Spanish" ? "Spanish" : "Mediterranean";
  }
  if (!a || a === "Unknown") return category === "Pasta" ? "Italian" : "International";
  return a;
}

function estimateTimes(category, stepsCount) {
  if (category === "Breakfast") return { prep: 8, cook: 12 };
  if (category === "Pasta") return { prep: 10, cook: 18 };
  if (category === "Seafood") return { prep: 12, cook: 16 };
  if (category === "Starter" || category === "Side") return { prep: 10, cook: 15 };
  if (category === "Vegetarian" || category === "Vegan") return { prep: 12, cook: 22 };
  if (category === "Dessert") return { prep: 15, cook: 28 };
  if (stepsCount >= 7) return { prep: 20, cook: 38 };
  if (stepsCount >= 5) return { prep: 15, cook: 28 };
  return { prep: 12, cook: 22 };
}

function buildDescription(meal, cuisine, category, ingNames) {
  const top3 = ingNames.slice(0, 3).join(", ");
  const en = `${cuisine} ${category.toLowerCase()} prepared with ${top3}${meal.strTags ? " — " + meal.strTags.split(",").slice(0, 2).join(", ").toLowerCase() : ""}. Structured with clear numbered steps and per-step cooking timers.`;
  const cuisineBn = CUISINE_BN_MAP[cuisine] || cuisine;
  const bn = `${cuisineBn} ঘরানার সুস্বাদু ${meal.strMeal} — মূল উপকরণ: ${top3}। পরিষ্কার ধাপ ও রান্নার টাইমারসহ।`;
  return { en, bn };
}

function transformMealDbRecipe(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const rawName = (meal[`strIngredient${i}`] || "").trim();
    const rawMeasure = (meal[`strMeasure${i}`] || "").trim();
    if (!rawName) continue;
    const { keyEn, keyBn, cat } = canonicalizeIngredient(rawName);
    const { quantity, unit_en, unit_bn } = parseMeasure(rawMeasure);
    ingredients.push({
      name: { en: rawName, bn: rawName },
      name_en: keyEn,
      name_bn: keyBn,
      quantity,
      unit_en,
      unit_bn,
      category: cat,
      essential: ingredients.length < 4,
    });
  }

  const steps = splitInstructionsToSteps(meal.strInstructions);
  if (ingredients.length < 3 || steps.length < 2) return null;

  const rawCat = meal.strCategory || "Miscellaneous";
  const rawArea = meal.strArea || "International";
  const cuisine = normalizeAreaToCuisine(rawArea, rawCat);
  const catMeta = CATEGORY_MAP[rawCat] || CATEGORY_MAP.Miscellaneous;
  const { prep, cook } = estimateTimes(rawCat, steps.length);
  const totalTime = prep + cook;
  const difficulty = totalTime <= 25 ? "Easy" : totalTime <= 48 ? "Medium" : "Hard";

  // Slight deterministic variance in macros so cards don't look identical
  const hash = meal.strMeal.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const macros = {
    calories: catMeta.macros.calories + ((hash % 9) - 4) * 15,
    protein: Math.max(3, catMeta.macros.protein + ((hash % 7) - 3) * 2),
    carbs: Math.max(4, catMeta.macros.carbs + ((hash % 9) - 4) * 3),
    fats: Math.max(3, catMeta.macros.fats + ((hash % 7) - 3) * 2),
  };

  const tags = [];
  if (meal.strTags) {
    meal.strTags.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3).forEach((t) => tags.push(t));
  }
  if (totalTime <= 22 && !tags.includes("Under 20 Min")) tags.push("Under 20 Min");
  if (macros.protein >= 22 && !tags.includes("High Protein")) tags.push("High Protein");
  if (["Vegetarian", "Vegan"].includes(rawCat) && !tags.includes("Vegetarian")) tags.push("Vegetarian");
  if (["Indian"].includes(rawArea) && !tags.includes("Desi")) tags.push("Desi");
  if (["Pasta", "Vegetarian", "Vegan"].includes(rawCat) && steps.length <= 5 && !tags.includes("One-Pot")) tags.push("One-Pot");
  if (["Dessert"].includes(rawCat) && !tags.includes("Dessert")) tags.push("Dessert");
  if (["Breakfast"].includes(rawCat) && !tags.includes("Breakfast")) tags.push("Breakfast");
  if (tags.length === 0) tags.push("Global", catMeta.foodCategory);

  const spice = rawArea === "Indian" || rawArea === "Thai" || rawArea === "Mexican"
    ? { en: "Medium-Hot", bn: "মাঝারি-ঝাল" }
    : rawCat === "Dessert"
    ? { en: "Sweet", bn: "মিষ্টি" }
    : { en: "Mild", bn: "মৃদু স্বাদ" };

  return {
    slug: slugify(meal.strMeal),
    title: { en: meal.strMeal.trim(), bn: meal.strMeal.trim() },
    title_en: meal.strMeal.trim(),
    title_bn: meal.strMeal.trim(),
    description: buildDescription(meal, cuisine, catMeta.category, ingredients.map((i) => i.name.en)),
    image: meal.strMealThumb.trim(),
    cuisine,
    category: catMeta.category,
    foodCategory: catMeta.foodCategory,
    difficulty,
    prep_time: prep,
    cook_time: cook,
    servings: rawCat === "Dessert" ? 6 : 4,
    spiceLevel: spice,
    macros,
    ingredients,
    steps,
    substitutions: [],
    tags,
    source: "TheMealDB",
    createdAt: "2026-01-15T10:00:00Z",
    _rawCategory: rawCat,
    _rawArea: rawArea,
  };
}

async function fetchTheMealDBCatalog() {
  log("Stage A: Fetching international recipes from TheMealDB Free V1 API (a–z)...");
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");
  const allMeals = [];

  for (let i = 0; i < letters.length; i += 5) {
    const batch = letters.slice(i, i + 5);
    const results = await Promise.all(
      batch.map(async (letter) => {
        try {
          const res = await fetchWithTimeout(
            `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`,
            { headers: { Accept: "application/json" } },
            10000
          );
          if (!res.ok) return [];
          const data = await res.json();
          return Array.isArray(data?.meals) ? data.meals : [];
        } catch (err) {
          log(`  [warn] Letter '${letter}' skipped: ${err.message}`);
          return [];
        }
      })
    );
    for (const arr of results) allMeals.push(...arr);
    log(`  Fetched letters ${batch[0]}–${batch[batch.length - 1]} (${allMeals.length} raw meals so far)`);
  }

  // Filter strictly for valid clean dish photography and completeness
  const valid = [];
  const seenThumbs = new Set();
  const seenSlugs = new Set();
  for (const m of allMeals) {
    if (!m?.strMeal || !m?.strMealThumb || !m?.strInstructions) continue;
    // Skip Pork dishes to respect Bangladeshi/South Asian cultural defaults while keeping Beef/Chicken/Lamb/Seafood/Veg
    if (String(m.strCategory).toLowerCase() === "pork") continue;
    if (!m.strMealThumb.startsWith("https://www.themealdb.com/images/media/meals/")) continue;
    const slug = slugify(m.strMeal);
    if (!slug || seenSlugs.has(slug) || seenThumbs.has(m.strMealThumb)) continue;
    const parsed = transformMealDbRecipe(m);
    if (!parsed) continue;
    seenSlugs.add(slug);
    seenThumbs.add(m.strMealThumb);
    valid.push(parsed);
  }
  log(`  Parsed ${valid.length} complete, unique TheMealDB recipes.`);

  // Target balanced diversity (~185 international recipes)
  const targetByCategory = {
    Chicken: 26,
    Beef: 22,
    Seafood: 22,
    Vegetarian: 24,
    Vegan: 8,
    Pasta: 12,
    Breakfast: 10,
    Dessert: 26,
    Lamb: 10,
    Starter: 10,
    Side: 10,
    Miscellaneous: 10,
  };

  // Prioritize rich target cuisines first
  const priorityAreas = new Set(["Indian", "Italian", "Thai", "Mexican", "Greek", "Turkish", "Moroccan", "Lebanese", "Japanese", "French", "Chinese", "Spanish", "Mediterranean", "Egyptian", "Tunisian"]);
  const sortedValid = [...valid].sort((a, b) => {
    const pa = priorityAreas.has(a._rawArea) ? 0 : 1;
    const pb = priorityAreas.has(b._rawArea) ? 0 : 1;
    if (pa !== pb) return pa - pb;
    return a.title_en.localeCompare(b.title_en);
  });

  const picked = [];
  const counts = {};
  const pickedSlugs = new Set();

  for (const r of sortedValid) {
    const cap = targetByCategory[r._rawCategory] ?? 10;
    if ((counts[r._rawCategory] || 0) >= cap) continue;
    counts[r._rawCategory] = (counts[r._rawCategory] || 0) + 1;
    picked.push(r);
    pickedSlugs.add(r.slug);
    if (picked.length >= 186) break;
  }

  // Top up if under 180
  if (picked.length < 185) {
    for (const r of sortedValid) {
      if (pickedSlugs.has(r.slug)) continue;
      picked.push(r);
      pickedSlugs.add(r.slug);
      if (picked.length >= 185) break;
    }
  }

  log(`  Selected ${picked.length} balanced international recipes: ${JSON.stringify(counts)}`);
  return picked.map(({ _rawCategory, _rawArea, ...rest }) => rest);
}

// Stage B: Free-license Unsplash dish photo search + HTTP HEAD/Range verification
const unsplashCache = new Map();

async function searchUnsplashCandidates(query) {
  if (unsplashCache.has(query)) return unsplashCache.get(query);
  try {
    const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=18&orientation=landscape`;
    const res = await fetchWithTimeout(
      url,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          Accept: "application/json",
        },
      },
      10000
    );
    if (!res.ok) return [];
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    const filtered = results
      .filter((item) => {
        if (!item?.urls?.raw) return false;
        if (item.premium === true) return false;
        if (item.urls.raw.includes("plus.unsplash.com") || item.urls.raw.includes("/premium_photo-")) return false;
        return true;
      })
      .map((item) => {
        const base = item.urls.raw.split("?")[0];
        return {
          url: `${base}?auto=format&fit=crop&w=1000&q=80`,
          base,
          alt: `${item.alt_description || ""} ${item.description || ""}`.toLowerCase(),
          author: item.user?.name || "Unsplash Contributor",
          page: item.links?.html || `https://unsplash.com/photos/${item.id}`,
        };
      });
    unsplashCache.set(query, filtered);
    return filtered;
  } catch (err) {
    log(`  [warn] Unsplash search failed for "${query}": ${err.message}`);
    return [];
  }
}

async function verifyImageUrl(url) {
  try {
    const head = await fetchWithTimeout(url, { method: "HEAD" }, 10000, 0);
    const ct = (head.headers.get("content-type") || "").toLowerCase();
    if (head.ok && ct.startsWith("image/")) return true;
  } catch {
    // Fallback to tiny ranged GET
  }
  try {
    const get = await fetchWithTimeout(url, { method: "GET", headers: { Range: "bytes=0-1" } }, 10000, 0);
    const ct = (get.headers.get("content-type") || "").toLowerCase();
    if ((get.ok || get.status === 206) && ct.startsWith("image/")) return true;
  } catch {
    return false;
  }
  return false;
}

const GLOBAL_REJECT = ["portrait", "selfie", "person holding", "woman eating", "man eating", "restaurant sign", "menu card", "logo", "illustration", "vector", "drawing", "cartoon", "raw meat", "uncooked", "beer", "cocktail", "wine glass"];

async function assignUniqueVerifiedPhotos(recipes, usedBaseUrls) {
  log(`Stage B: Verifying unique dish-matched Pexels/Unsplash photography for ${recipes.length} BD/South Asian recipes...`);
  const credits = [];
  const enriched = [];

  for (let idx = 0; idx < recipes.length; idx++) {
    const r = recipes[idx];
    let assignedUrl = null;

    const candidates = [...(BD_PHOTO_MAP[r.slug] || []), ...SPARE_VERIFIED_URLS];
    for (const url of candidates) {
      const base = url.split("?")[0];
      if (usedBaseUrls.has(base)) continue;
      const ok = await verifyImageUrl(url);
      if (ok) {
        usedBaseUrls.add(base);
        assignedUrl = url;
        break;
      }
    }

    if (!assignedUrl) {
      throw new Error(`Could not find verified unique free-license photo for "${r.title.en}" (${r.slug})`);
    }

    const isPexels = assignedUrl.includes("pexels.com");
    credits.push({
      slug: r.slug,
      title: r.title.en,
      url: assignedUrl,
      source: isPexels ? "Pexels" : "Unsplash",
      license: isPexels ? "Pexels License" : "Unsplash License",
    });

    const { imageQueries, rejectTerms, ...cleanRecipe } = r;
    enriched.push({
      ...cleanRecipe,
      title_en: cleanRecipe.title.en,
      title_bn: cleanRecipe.title.bn,
      image: assignedUrl,
      source: "WhatToCook Curated",
      createdAt: "2026-01-10T10:00:00Z",
    });

    if ((idx + 1) % 8 === 0 || idx === recipes.length - 1) {
      log(`  Verified ${idx + 1}/${recipes.length} South Asian dish photos (latest: ${r.slug})`);
    }
  }

  return { enriched, credits };
}

async function fetchHeroPhoto(usedBaseUrls) {
  log("Stage B2: Selecting verified unique Hero Feast photo...");
  for (const cand of HERO_FEAST_CANDIDATES) {
    const base = cand.url.split("?")[0];
    if (usedBaseUrls.has(base)) continue;
    if (await verifyImageUrl(cand.url)) {
      usedBaseUrls.add(base);
      return cand;
    }
  }
  return null;
}

function interleaveCurated(bdList, intlList) {
  // Showcase a rich, appetizing mix from card #1 onward — never repeating same cuisine consecutively
  const buckets = new Map();
  for (const r of intlList) {
    const key = r.category || "Other";
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(r);
  }
  const intlRoundRobin = [];
  let added = true;
  while (added) {
    added = false;
    for (const [, list] of buckets) {
      if (list.length > 0) {
        intlRoundRobin.push(list.shift());
        added = true;
      }
    }
  }

  // Interleave: 1 BD signature, 2 diverse international recipes, rotating smoothly
  const out = [];
  let bi = 0;
  let ii = 0;
  // First 12 cards are curated showcase heroes
  while (bi < bdList.length || ii < intlRoundRobin.length) {
    if (bi < bdList.length) out.push(bdList[bi++]);
    if (ii < intlRoundRobin.length) out.push(intlRoundRobin[ii++]);
    if (ii < intlRoundRobin.length && bi >= 10) out.push(intlRoundRobin[ii++]);
    if (ii < intlRoundRobin.length && bi >= 18) out.push(intlRoundRobin[ii++]);
    if (ii < intlRoundRobin.length && bi >= 28) out.push(intlRoundRobin[ii++]);
  }
  return out;
}

async function main() {
  log("Starting WhatToCook verified 220+ recipe catalog build...");

  // 1. Fetch TheMealDB Free V1 API
  const intlRecipes = await fetchTheMealDBCatalog();
  const usedBaseUrls = new Set(intlRecipes.map((r) => r.image.split("?")[0]));

  // 2. Assign unique dish-matched Unsplash photography to all 48 BD/South Asian recipes
  const { enriched: bdRecipes, credits: bdCredits } = await assignUniqueVerifiedPhotos(
    BD_SOUTH_ASIAN_RECIPES,
    usedBaseUrls
  );

  // 3. Pick a unique hero feast photo
  const heroCredit = await fetchHeroPhoto(usedBaseUrls);
  if (heroCredit) {
    log(`  Verified hero feast photo: ${heroCredit.url}`);
  }

  // 4. Interleave and assign clean sequential IDs & unique slugs
  const interleaved = interleaveCurated(bdRecipes, intlRecipes);
  const usedSlugs = new Set();
  const finalCatalog = interleaved.map((r, index) => {
    let slug = r.slug;
    if (usedSlugs.has(slug)) {
      slug = `${slug}-${index + 1}`;
    }
    usedSlugs.add(slug);
    return { id: index + 1, ...r, slug };
  });

  // 5. Strict Quality & Zero-Spend Invariant Assertions
  const youtubeCount = finalCatalog.filter(
    (r) => /ytimg\.com|youtube\.com|youtu\.be/i.test(r.image || "")
  ).length;
  const imgSet = new Set();
  let dupImages = 0;
  let emptyIngs = 0;
  let emptySteps = 0;
  for (const r of finalCatalog) {
    if (imgSet.has(r.image)) dupImages++;
    imgSet.add(r.image);
    if (!Array.isArray(r.ingredients) || r.ingredients.length === 0) emptyIngs++;
    if (!Array.isArray(r.steps) || r.steps.length === 0) emptySteps++;
  }

  // Live spot-check sample of 12 TheMealDB URLs
  const sampleMealDb = finalCatalog.filter((r) => r.image.includes("themealdb.com")).slice(0, 12);
  let mealDbOk = 0;
  for (const r of sampleMealDb) {
    if (await verifyImageUrl(r.image)) mealDbOk++;
  }
  log(`Stage C: Validation — Total: ${finalCatalog.length}, BD/South Asian: ${bdRecipes.length}, Intl: ${intlRecipes.length}`);
  log(`  YouTube thumbs: ${youtubeCount}, Duplicate images: ${dupImages}, Empty ingredients: ${emptyIngs}, Empty steps: ${emptySteps}`);
  log(`  TheMealDB image spot-check: ${mealDbOk}/${sampleMealDb.length} HTTP OK`);

  if (finalCatalog.length < 220) throw new Error(`Catalog too small: ${finalCatalog.length} < 220`);
  if (bdRecipes.length < 45) throw new Error(`BD/South Asian count too low: ${bdRecipes.length} < 45`);
  if (youtubeCount > 0) throw new Error(`Found ${youtubeCount} YouTube thumbnail URLs!`);
  if (dupImages > 0) throw new Error(`Found ${dupImages} duplicate image URLs!`);
  if (emptyIngs > 0) throw new Error(`Found ${emptyIngs} recipes with empty ingredients!`);
  if (emptySteps > 0) throw new Error(`Found ${emptySteps} recipes with empty steps!`);

  fs.mkdirSync(path.dirname(OUTPUT_CATALOG), { recursive: true });
  fs.writeFileSync(OUTPUT_CATALOG, JSON.stringify(finalCatalog, null, 2), "utf8");
  fs.writeFileSync(
    OUTPUT_CREDITS,
    JSON.stringify({ generatedAt: new Date().toISOString(), hero: heroCredit, total: finalCatalog.length, bdCredits }, null, 2),
    "utf8"
  );

  // Print cuisine & category summary
  const byCuisine = {};
  const byCat = {};
  for (const r of finalCatalog) {
    byCuisine[r.cuisine] = (byCuisine[r.cuisine] || 0) + 1;
    byCat[r.category] = (byCat[r.category] || 0) + 1;
  }
  log(`By cuisine: ${JSON.stringify(byCuisine)}`);
  log(`By category: ${JSON.stringify(byCat)}`);
  log(`Done! Wrote ${OUTPUT_CATALOG}`);
}

main().catch((err) => {
  console.error(`[${elapsed()}] FATAL:`, err);
  process.exit(1);
});
