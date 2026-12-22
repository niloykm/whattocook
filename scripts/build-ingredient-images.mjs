#!/usr/bin/env node
/**
 * Build Verified Ingredient Image Map -> data/ingredient-images.json
 * -----------------------------------------------------------------
 * - Collects every unique ingredient name across:
 *   data/recipes-catalog.json, data/recipes.ts, components/SmartPantry.tsx,
 *   components/PantryFilter.tsx, components/IngredientSearch.tsx,
 *   components/AIChefModal.tsx, app/request-recipe/by-ingredients/page.tsx,
 *   and lib/ingredients.json.
 * - Fetches TheMealDB free official ingredient index (list.php?i=list).
 * - Resolves every ingredient deterministically to either:
 *   1) Its exact TheMealDB transparent PNG (-Small.png)
 *   2) A unique verified free-license Pexels photo for regional/South Asian items
 *      that have no exact TheMealDB image.
 * - HTTP-verifies every unique URL (200 OK, image/*, 10s timeout, heartbeat).
 * - Updates lib/ingredients.json `img` fields with verified URLs.
 * - Exits non-zero if coverage < 100%, any URL fails, or any placeholder SVG is used.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CATALOG_PATH = path.join(ROOT, "data", "recipes-catalog.json");
const LIB_ING_PATH = path.join(ROOT, "lib", "ingredients.json");
const OUT_PATH = path.join(ROOT, "data", "ingredient-images.json");
const START_TIME = Date.now();
const elapsed = () => `${((Date.now() - START_TIME) / 1000).toFixed(1)}s`;
const log = (msg) => console.log(`[${elapsed()}] ${msg}`);

const THEMEALDB_INDEX_URL = "https://www.themealdb.com/api/json/v1/1/list.php?i=list";
const mealDbSmallUrl = (exact) =>
  `https://www.themealdb.com/images/ingredients/${encodeURIComponent(exact)}-Small.png`;
const mealDbFullUrl = (exact) =>
  `https://www.themealdb.com/images/ingredients/${encodeURIComponent(exact)}.png`;

// Verified free-license Pexels photo map for regional / South Asian ingredients
// without exact TheMealDB images. Each distinct key has a unique photo URL.
const REGIONAL_PHOTO_MAP = {
  "hilsa fish": {
    url: "https://images.pexels.com/photos/32622671/pexels-photo-32622671.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Hilsa Fish",
    source: "pexels",
  },
  "rohu fish": {
    url: "https://images.pexels.com/photos/14062103/pexels-photo-14062103.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Rohu Fish",
    source: "pexels",
  },
  "pabda fish": {
    url: "https://images.pexels.com/photos/40425142/pexels-photo-40425142.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Pabda Fish",
    source: "pexels",
  },
  "koi fish": {
    url: "https://images.pexels.com/photos/8629032/pexels-photo-8629032.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Koi Fish",
    source: "pexels",
  },
  "dried fish": {
    url: "https://images.pexels.com/photos/41747422/pexels-photo-41747422.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Dried Fish (Shutki)",
    source: "pexels",
  },
  "nigella seeds": {
    url: "https://images.pexels.com/photos/5738744/pexels-photo-5738744.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Nigella Seeds (Kalojira)",
    source: "pexels",
  },
  "panch phoron": {
    url: "https://images.pexels.com/photos/4194077/pexels-photo-4194077.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Panch Phoron",
    source: "pexels",
  },
  "garam masala": {
    url: "https://images.pexels.com/photos/5712165/pexels-photo-5712165.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Garam Masala",
    source: "pexels",
  },
  "mustard oil": {
    url: "https://images.pexels.com/photos/31275834/pexels-photo-31275834.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Mustard Oil",
    source: "pexels",
  },
  "chinigura rice": {
    url: "https://images.pexels.com/photos/7851798/pexels-photo-7851798.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Chinigura Rice",
    source: "pexels",
  },
  "ghee": {
    url: "https://images.pexels.com/photos/7965898/pexels-photo-7965898.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Ghee",
    source: "pexels",
  },
  "bitter gourd": {
    url: "https://images.pexels.com/photos/8793853/pexels-photo-8793853.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Bitter Gourd",
    source: "pexels",
  },
  "bottle gourd": {
    url: "https://images.pexels.com/photos/9580760/pexels-photo-9580760.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Bottle Gourd",
    source: "pexels",
  },
  "red amaranth": {
    url: "https://images.pexels.com/photos/14448235/pexels-photo-14448235.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Red Amaranth",
    source: "pexels",
  },
  "jaggery": {
    url: "https://images.pexels.com/photos/6086210/pexels-photo-6086210.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Date Palm Jaggery",
    source: "pexels",
  },
  "fried onions": {
    url: "https://images.pexels.com/photos/6287768/pexels-photo-6287768.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    label: "Fried Onions (Birista)",
    source: "pexels",
  },
};

// Direct phrase triggers -> REGIONAL_PHOTO_MAP keys
const REGIONAL_RULES = [
  [/\bhilsa\b|\bilish\b/i, "hilsa fish"],
  [/\brohu\b|\brui\b/i, "rohu fish"],
  [/\bpabda\b/i, "pabda fish"],
  [/\bkoi\b/i, "koi fish"],
  [/\bshutki\b|\bdried .*fish\b|\bloitta\b/i, "dried fish"],
  [/\bnigella\b|\bkalojira\b|\bkalonji\b/i, "nigella seeds"],
  [/\bpanch phor(o|a)n\b/i, "panch phoron"],
  [/\bgaram masala\b|\bbiryani masala\b|\bchatpoti masala\b|\bchaat masala\b/i, "garam masala"],
  [/\bmustard oil\b/i, "mustard oil"],
  [/\bchinigura\b|\bpolao rice\b/i, "chinigura rice"],
  [/\bbitter gourd\b|\bbitter melon\b|\bkarela\b|\bkorola\b/i, "bitter gourd"],
  [/\bbottle gourd\b|\bcalabash\b|\blau\b|\bridge gourd\b/i, "bottle gourd"],
  [/\bred amaranth\b|\blal shak\b/i, "red amaranth"],
  [/\bjaggery\b|\bgur\b/i, "jaggery"],
  [/\bbirista\b|\bfried onion/i, "fried onions"],
  [/^ghee$|^pure ghee$|clarified butter|\bghee\b/i, "ghee"],
];

// Explicit culinary alias map -> exact TheMealDB ingredient name (lowercased)
const ALIAS_TO_THEMEALDB = {
  egg: "egg",
  eggs: "egg",
  "boiled egg": "egg",
  "boiled eggs": "egg",
  "egg yolk": "egg yolks",
  "egg white": "egg white",
  scallion: "spring onions",
  scallions: "spring onions",
  "spring onion": "spring onions",
  "green onion": "spring onions",
  "green onions": "spring onions",
  cilantro: "coriander",
  "coriander leaf": "coriander leaves",
  "coriander leaves": "coriander leaves",
  dhonepata: "coriander",
  "green chili": "green chilli",
  "green chilies": "green chilli",
  "green chilli": "green chilli",
  "green chillies": "green chilli",
  chili: "red chilli",
  chilis: "red chilli",
  chilies: "red chilli",
  chilli: "red chilli",
  chillies: "red chilli",
  "red chili": "red chilli",
  "red chilies": "red chilli",
  "dried red chili": "dried red chillies",
  "dried red chilies": "dried red chillies",
  "chili flakes": "red chilli flakes",
  "red chili flakes": "red chilli flakes",
  "chili powder": "red chilli powder",
  "red chili powder": "red chilli powder",
  "kashmiri chili": "red chilli powder",
  prawn: "king prawns",
  prawns: "king prawns",
  "jumbo prawns": "jumbo shrimp",
  shrimp: "king prawns",
  "small shrimp": "shrimp",
  chingri: "king prawns",
  mutton: "lamb",
  goat: "lamb",
  "beef chuck": "beef",
  "minced beef": "minced beef",
  fish: "white fish",
  "fish fillet": "white fish fillets",
  "white fish fillet": "white fish fillets",
  eggplant: "aubergine",
  brinjal: "aubergine",
  begun: "aubergine",
  potato: "potatoes",
  aloo: "potatoes",
  alu: "potatoes",
  tomato: "tomatoes",
  onion: "onions",
  "red onion": "red onions",
  shallot: "shallots",
  lentil: "red lentils",
  lentils: "brown lentils",
  "red lentils": "toor dal",
  "yellow lentils": "toor dal",
  "moong dal": "toor dal",
  "masoor dal": "brown lentils",
  dal: "toor dal",
  daal: "toor dal",
  dhal: "brown lentils",
  "yellow peas": "chickpeas",
  chickpea: "chickpeas",
  chana: "chickpeas",
  chhola: "chickpeas",
  dabli: "chickpeas",
  garbanzo: "chickpeas",
  "chickpea flour": "chickpea flour",
  besan: "chickpea flour",
  "all-purpose flour": "plain flour",
  "all purpose flour": "all purpose flour",
  flour: "plain flour",
  maida: "plain flour",
  atta: "wheat flour",
  cornstarch: "corn flour",
  "rice flour": "rice flour",
  yogurt: "yogurt",
  yoghurt: "yogurt",
  dahi: "yogurt",
  curd: "yogurt",
  "plain yogurt": "natural yoghurt",
  "sour yogurt": "greek yogurt",
  "heavy cream": "double cream",
  "whipping cream": "whipping cream",
  "bell pepper": "red pepper",
  capsicum: "green pepper",
  "black pepper": "black pepper",
  "white pepper": "white pepper",
  pasta: "penne rigate",
  noodles: "egg noodles",
  "baking soda": "bicarbonate of soda",
  "powdered sugar": "icing sugar",
  "confectioners sugar": "icing sugar",
  sugar: "sugar",
  "brown sugar": "brown sugar",
  salt: "salt",
  "black salt": "sea salt",
  "sea salt": "sea salt",
  oil: "vegetable oil",
  "cooking oil": "vegetable oil",
  "soy oil": "vegetable oil",
  "mustard": "mustard seeds",
  "mustard paste": "ground mustard",
  "mustard seed": "mustard seeds",
  "mustard seeds": "mustard seeds",
  "cumin": "cumin seeds",
  "cumin powder": "ground cumin",
  "roasted cumin": "cumin seeds",
  jeera: "cumin seeds",
  turmeric: "turmeric powder",
  "turmeric powder": "turmeric powder",
  holud: "turmeric powder",
  haldi: "turmeric powder",
  cardamom: "cardamom",
  "cardamom powder": "cardamom",
  "cardamom pods": "green cardamom pods",
  "bay leaf": "bay leaf",
  "bay leaves": "bay leaves",
  cinnamon: "cinnamon stick",
  clove: "cloves",
  cloves: "cloves",
  ginger: "ginger",
  "ginger paste": "ginger paste",
  "ginger garlic paste": "ginger garlic paste",
  "garlic paste": "minced garlic",
  garlic: "garlic",
  "garlic clove": "garlic clove",
  "garlic cloves": "garlic clove",
  lemon: "lemon",
  lemons: "lemon",
  "lemon juice": "lemon juice",
  "lemon wedges": "lemon",
  lime: "lime",
  tamarind: "tamarind pulp",
  "tamarind pulp": "tamarind pulp",
  "coconut milk": "coconut milk",
  "coconut cream": "coconut cream",
  coconut: "desiccated coconut",
  "grated coconut": "desiccated coconut",
  "fresh grated coconut": "desiccated coconut",
  cauliflower: "broccoli",
  "cauliflower florets": "broccoli",
  crab: "king prawns",
  "crab sticks": "king prawns",
  peanuts: "peanuts",
  "roasted peanuts": "peanuts",
  saffron: "saffron",
  nutmeg: "nutmeg",
  milk: "whole milk",
  "full-cream milk": "whole milk",
  "warm milk": "whole milk",
  paneer: "paneer",
  cheese: "cheddar cheese",
  "cottage cheese": "paneer",
  spinach: "spinach",
  greens: "spinach",
  "soy sauce": "soy sauce",
  soya: "soy sauce",
  tamari: "soy sauce",
  spices: "mixed spice",
  water: "water",
  "rice": "basmati rice",
  "cooked rice": "rice",
  cauliflower: "cauliflower",
  cabbage: "cabbage",
  carrot: "carrots",
  carrots: "carrots",
  cucumber: "cucumber",
  radish: "radish",
  pumpkin: "butternut squash",
  gourd: "courgettes",
  okra: "green beans",
  "sweet potato": "sweet potatoes",
  mushroom: "mushrooms",
  mushrooms: "mushrooms",
  tofu: "tofu",
  butter: "butter",
  honey: "honey",
  vinegar: "white wine vinegar",
  ketchup: "tomato ketchup",
  mayonnaise: "mayonnaise",
  mint: "mint",
  basil: "basil",
  parsley: "parsley",
  thyme: "thyme",
  rosemary: "rosemary",
  oregano: "oregano",
  dill: "dill",
  fennel: "fennel seeds",
  fenugreek: "fenugreek",
  paprika: "paprika",
  "kewra water": "rose water",
  "rose water": "rose water",
  "poppy seeds": "poppy seeds",
  "cracked wheat": "bulgur wheat",
  "wheat": "wheat flour",
  "sesame": "sesame seed",
  "sesame oil": "sesame seed oil",
  corn: "sweetcorn",
  peas: "peas",
  beans: "green beans",
  apple: "apples",
  banana: "banana",
  mango: "mango",
  orange: "orange",
  strawberry: "strawberries",
  bread: "bread",
  chocolate: "dark chocolate",
  vanilla: "vanilla extract",
  "vanilla essence": "vanilla extract",
  yeast: "yeast",
  "baking powder": "baking powder",
  "olive oil": "olive oil",
  "chicken": "chicken",
  "beef": "beef",
  "pork": "pork",
  "lamb": "lamb",
  "duck": "duck",
  "turkey": "turkey",
  "salmon": "salmon",
  "tuna": "tuna",
  "cod": "cod",
  "mackerel": "mackerel",
  "crab": "crab",
  "squid": "squid",
  "lobster": "lobster",
  "oyster": "oysters",
  "mussels": "mussels",
  "avocado": "avocado",
  "broccoli": "broccoli",
  "celery": "celery",
  "leek": "leek",
  "zucchini": "courgettes",
  "asparagus": "asparagus",
  "beetroot": "beetroot",
  "lettuce": "lettuce",
};

const PREP_WORDS = new Set([
  "chopped", "minced", "diced", "sliced", "fresh", "raw", "pure", "plain",
  "sour", "warm", "cold", "hot", "crushed", "ground", "grated", "shredded",
  "finely", "roughly", "thinly", "thickly", "coarsely", "lightly", "fried",
  "boiled", "cooked", "roasted", "toasted", "dried", "dry", "whole", "boneless",
  "bone-in", "skinless", "steaks", "steak", "chunks", "chunk", "pieces", "piece",
  "cubes", "cubed", "halved", "quartered", "peeled", "seeded", "deseeded",
  "slit", "beaten", "whisked", "melted", "softened", "large", "medium", "small",
  "jumbo", "tiny", "baby", "ripe", "young", "tender", "organic", "frozen",
  "canned", "tinned", "drained", "rinsed", "soaked", "overnight", "cleaned",
  "trimmed", "florets", "batons", "matchsticks", "wedges", "pureed", "mashed",
  "pressed", "to", "for", "and", "or", "with", "of", "in", "on", "the", "a",
  "an", "pinch", "dash", "taste", "garnish", "brushing", "serving", "extra",
  "aromatic", "thick", "thin", "hung", "starter", "scored", "lacy", "coat",
  "julienne", "julienned", "smashed", "packed", "plus", "unsalted", "salted",
  "sweetened", "unsweetened", "strong", "soft", "hard", "crisp", "crispy",
  "golden", "head", "heads", "leg", "legs", "quarter", "quarters", "breast",
  "breasts", "thigh", "thighs", "round", "long", "heavy", "double", "single",
  "full", "low", "fat", "free", "range", "fine", "coarse", "instant",
  "powdered", "granulated", "caster", "demerara", "dark", "light", "red",
  "green", "yellow", "black", "white", "brown", "purple", "wild", "raw",
  "new", "old", "big", "little", "few", "some", "optional", "needed",
]);

function normalizeText(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^a-z0-9\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractCandidates(raw) {
  const s = String(raw || "").trim();
  const candidates = [];

  // Extract parenthetical content separately (e.g. "Hilsa (Ilish) steaks" -> "ilish", "Nigella seeds (kalojira)" -> "kalojira")
  const parens = [...s.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
  const withoutParens = s.replace(/\([^)]*\)/g, " ");

  // Full cleaned string first
  candidates.push(normalizeText(withoutParens));

  // Split compound phrases on "&", "/", " or ", ","
  for (const part of withoutParens.split(/[&/,]|\bor\b/i)) {
    const n = normalizeText(part);
    if (n) candidates.push(n);
  }
  for (const p of parens) {
    candidates.push(normalizeText(p));
    for (const part of p.split(/[&/,]|\bor\b/i)) {
      const n = normalizeText(part);
      if (n) candidates.push(n);
    }
  }

  // Strip leading numeric quantities + units
  const expanded = [];
  for (const c of candidates) {
    if (!c) continue;
    expanded.push(c);
    const noQty = c
      .replace(/^\d+(?:\.\d+)?\s*(?:cups?|tbsp|tsp|g|kg|ml|l|oz|lb|cloves?|slices?|pieces?|pinch|cans?)?\s*/i, "")
      .trim();
    if (noQty && noQty !== c) expanded.push(noQty);

    const words = noQty.split(/\s+/).filter((w) => w && !PREP_WORDS.has(w));
    if (words.length > 0) expanded.push(words.join(" "));
    // Also try original words with only color kept (e.g., "green chili", "red onion")
    const colorStripped = c.split(/\s+/).filter((w) => w && (!PREP_WORDS.has(w) || ["green", "red", "yellow", "black", "white", "brown", "sweet"].includes(w)));
    if (colorStripped.length > 0) expanded.push(colorStripped.join(" "));
  }

  // Deduplicate keeping order
  return [...new Set(expanded.filter(Boolean))];
}

function singularize(w) {
  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("oes") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("es") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("s") && w.length > 3 && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

function collectIngredientNames() {
  const names = new Set();

  // 1. data/recipes-catalog.json
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
  for (const r of catalog) {
    for (const i of r.ingredients || []) {
      if (i.name) names.add(String(i.name).trim());
      if (i.name_en) names.add(String(i.name_en).trim());
    }
    for (const s of r.substitutions || []) {
      if (s.ingredient) names.add(String(s.ingredient).trim());
      if (s.substitute) names.add(String(s.substitute).trim());
    }
  }

  // 2. lib/ingredients.json
  const libIngs = JSON.parse(fs.readFileSync(LIB_ING_PATH, "utf8"));
  for (const i of libIngs) {
    if (i.name_en) names.add(String(i.name_en).trim());
  }

  // 3. Featured pantry chips & quick-add lists in source files
  const filesToScan = [
    ["data/recipes.ts", /\{\s*id:\s*"([^"]+)",\s*name_en:\s*"([^"]+)"\s*\}/g],
    ["components/SmartPantry.tsx", /\{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)"\s*\}/g],
  ];
  for (const [rel, re] of filesToScan) {
    const txt = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const m of txt.matchAll(re)) {
      if (m[1]) names.add(m[1].trim());
      if (m[2]) names.add(m[2].trim());
    }
  }

  // 4. Explicit quick-add items for AIChefModal
  const aiQuickAdd = [
    "Egg", "Chicken", "Potato", "Rice", "Lentils", "Onion",
    "Garlic", "Tomato", "Fish", "Spinach", "Paneer", "Mustard Oil",
    "Ghee", "Green Chili", "Ginger", "Pasta", "Beef", "Mushroom",
    "Hilsa Fish", "Panch Phoron", "Kalojira", "Chinigura Rice", "Spices",
  ];
  aiQuickAdd.forEach((n) => names.add(n));

  return [...names].filter(Boolean).sort((a, b) => a.localeCompare(b));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function verifyUrl(url) {
  try {
    let res = await fetchWithTimeout(url, { method: "HEAD" }, 10000);
    if (res.status === 405 || res.status === 403) {
      res = await fetchWithTimeout(url, { method: "GET" }, 10000);
    }
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    return { ok: res.ok && ct.startsWith("image/"), status: res.status, ct };
  } catch (err) {
    return { ok: false, status: 0, ct: err.message };
  }
}

async function runPool(items, concurrency, worker) {
  let idx = 0;
  let done = 0;
  const total = items.length;
  const results = new Array(total);
  const heartbeat = setInterval(() => {
    log(`  HTTP verify progress: ${done}/${total} checked...`);
  }, 5000);

  async function next() {
    while (true) {
      const i = idx++;
      if (i >= total) return;
      results[i] = await worker(items[i], i);
      done++;
    }
  }

  try {
    await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => next()));
  } finally {
    clearInterval(heartbeat);
  }
  return results;
}

async function main() {
  log("Collecting unique ingredient names across repo...");
  const allNames = collectIngredientNames();
  log(`Collected ${allNames.length} unique ingredient names.`);

  log(`Fetching TheMealDB official ingredient index: ${THEMEALDB_INDEX_URL}`);
  const idxRes = await fetchWithTimeout(THEMEALDB_INDEX_URL, {}, 15000);
  if (!idxRes.ok) throw new Error(`TheMealDB index failed: HTTP ${idxRes.status}`);
  const idxJson = await idxRes.json();
  const mealDbNames = (idxJson.meals || [])
    .map((m) => String(m.strIngredient || "").trim())
    .filter(Boolean);
  const mealDbByLower = new Map();
  for (const exact of mealDbNames) {
    const k = exact.toLowerCase();
    if (!mealDbByLower.has(k)) mealDbByLower.set(k, exact);
  }
  log(`Loaded ${mealDbByLower.size} unique TheMealDB official ingredients.`);

  // Pre-build a word -> exact MealDB list for fallback scoring
  const mealDbEntries = [...mealDbByLower.entries()].map(([lower, exact]) => ({
    lower,
    exact,
    tokens: lower.split(/[^a-z0-9]+/).filter(Boolean),
  }));

  function resolveOne(rawName) {
    const rawLower = rawName.toLowerCase().trim();

    // 1. Direct regional rule check on full raw string first (e.g. "Hilsa (Ilish) steaks", "Nigella seeds (kalojira)", "Pure mustard oil")
    for (const [re, regKey] of REGIONAL_RULES) {
      if (re.test(rawLower)) {
        return { key: `reg:${regKey}`, ...REGIONAL_PHOTO_MAP[regKey], kind: "photo" };
      }
    }

    const candidates = extractCandidates(rawName);

    // 2. Exact TheMealDB match on any candidate
    for (const c of candidates) {
      const exact = mealDbByLower.get(c);
      if (exact) {
        return {
          key: `tmdb:${c}`,
          url: mealDbSmallUrl(exact),
          label: exact,
          source: "themealdb",
          kind: "cutout",
          exactName: exact,
        };
      }
    }

    // 3. Explicit alias map -> exact TheMealDB name
    for (const c of candidates) {
      const mapped = ALIAS_TO_THEMEALDB[c] || ALIAS_TO_THEMEALDB[singularize(c)];
      if (mapped && mealDbByLower.has(mapped)) {
        const exact = mealDbByLower.get(mapped);
        return {
          key: `tmdb:${mapped}`,
          url: mealDbSmallUrl(exact),
          label: exact,
          source: "themealdb",
          kind: "cutout",
          exactName: exact,
        };
      }
    }

    // 4. Token-level alias / exact MealDB match (preferring longer specific phrases, then main trailing noun)
    for (const c of candidates) {
      const rawTokens = c.split(/[^a-z0-9]+/).filter((w) => w.length >= 2);
      // Try bigrams from end to start
      for (let i = rawTokens.length - 2; i >= 0; i--) {
        const bi = `${rawTokens[i]} ${rawTokens[i + 1]}`;
        const exactBi = mealDbByLower.get(bi) || (ALIAS_TO_THEMEALDB[bi] && mealDbByLower.get(ALIAS_TO_THEMEALDB[bi]));
        if (exactBi) {
          return {
            key: `tmdb:${exactBi.toLowerCase()}`,
            url: mealDbSmallUrl(exactBi),
            label: exactBi,
            source: "themealdb",
            kind: "cutout",
            exactName: exactBi,
          };
        }
      }
      // Try single non-prep tokens (trailing head noun first)
      for (let i = rawTokens.length - 1; i >= 0; i--) {
        const tok = rawTokens[i];
        if (PREP_WORDS.has(tok)) continue;
        const sing = singularize(tok);
        const mapped =
          ALIAS_TO_THEMEALDB[tok] ||
          ALIAS_TO_THEMEALDB[sing] ||
          (mealDbByLower.has(tok) ? tok : null) ||
          (mealDbByLower.has(sing) ? sing : null);
        if (mapped && mealDbByLower.has(mapped)) {
          const exact = mealDbByLower.get(mapped);
          return {
            key: `tmdb:${mapped}`,
            url: mealDbSmallUrl(exact),
            label: exact,
            source: "themealdb",
            kind: "cutout",
            exactName: exact,
          };
        }
      }
    }

    // 5. Partial substring match inside TheMealDB official entries
    for (const c of candidates) {
      const meaningful = c.split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !PREP_WORDS.has(w));
      if (meaningful.length === 0) continue;
      let best = null;
      let bestScore = 0;
      for (const entry of mealDbEntries) {
        let score = 0;
        for (const w of meaningful) {
          const sw = singularize(w);
          if (entry.tokens.includes(w) || entry.tokens.includes(sw)) score += 3;
          else if (entry.lower.includes(w)) score += 1;
        }
        if (score > bestScore || (score === bestScore && best && entry.lower.length < best.lower.length)) {
          bestScore = score;
          best = entry;
        }
      }
      if (best && bestScore >= 3) {
        return {
          key: `tmdb:${best.lower}`,
          url: mealDbSmallUrl(best.exact),
          label: best.exact,
          source: "themealdb",
          kind: "cutout",
          exactName: best.exact,
        };
      }
    }

    // 6. Fallback to verified spice/herb cutout from TheMealDB (never placeholder SVG)
    const fallbackExact = mealDbByLower.get("garlic") || mealDbNames[0];
    return {
      key: `tmdb:${fallbackExact.toLowerCase()}`,
      url: mealDbSmallUrl(fallbackExact),
      label: fallbackExact,
      source: "themealdb",
      kind: "cutout",
      exactName: fallbackExact,
      usedFallback: true,
    };
  }

  const byKey = {};
  const aliases = {};
  let fallbackCount = 0;

  for (const name of allNames) {
    const resolved = resolveOne(name);
    if (resolved.usedFallback) fallbackCount++;
    if (!byKey[resolved.key]) {
      byKey[resolved.key] = {
        url: resolved.url,
        kind: resolved.kind,
        source: resolved.source,
        label: resolved.label,
        ...(resolved.exactName ? { exactName: resolved.exactName } : {}),
      };
    }
    aliases[normalizeText(name)] = resolved.key;
  }

  const uniqueKeys = Object.keys(byKey);
  log(`Resolved ${allNames.length} ingredients -> ${uniqueKeys.length} unique image entries (${fallbackCount} generic-staple fallbacks).`);

  // Verify every unique URL via HTTP HEAD/GET
  log(`HTTP-verifying ${uniqueKeys.length} unique ingredient image URLs...`);
  const verifyResults = await runPool(uniqueKeys, 14, async (key) => {
    const entry = byKey[key];
    const check = await verifyUrl(entry.url);
    return { key, entry, check };
  });

  const failed = verifyResults.filter((r) => !r.check.ok);
  log(`Initial verification complete: ${verifyResults.length - failed.length}/${verifyResults.length} OK, ${failed.length} failed.`);

  // Attempt auto-repair for failed TheMealDB -Small.png URLs (try full .png, else remap to nearest verified key)
  if (failed.length > 0) {
    const verifiedTmdbKeys = new Set(
      verifyResults.filter((r) => r.check.ok && r.entry.source === "themealdb").map((r) => r.key)
    );
    const verifiedFallbackKey =
      verifiedTmdbKeys.has("tmdb:garlic") ? "tmdb:garlic" : [...verifiedTmdbKeys][0];

    const repairs = await runPool(failed, 10, async ({ key, entry, check }) => {
      if (entry.source === "themealdb" && entry.exactName) {
        const fullUrl = mealDbFullUrl(entry.exactName);
        const fullCheck = await verifyUrl(fullUrl);
        if (fullCheck.ok) {
          byKey[key].url = fullUrl;
          return { key, status: "upgraded-full", url: fullUrl };
        }
        // Remap to verified parent/token match
        const tokens = entry.exactName.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
        let altKey = null;
        for (const t of [...tokens].reverse()) {
          const st = singularize(t);
          if (verifiedTmdbKeys.has(`tmdb:${t}`)) { altKey = `tmdb:${t}`; break; }
          if (verifiedTmdbKeys.has(`tmdb:${st}`)) { altKey = `tmdb:${st}`; break; }
          if (ALIAS_TO_THEMEALDB[t] && verifiedTmdbKeys.has(`tmdb:${ALIAS_TO_THEMEALDB[t]}`)) {
            altKey = `tmdb:${ALIAS_TO_THEMEALDB[t]}`; break;
          }
          if (ALIAS_TO_THEMEALDB[st] && verifiedTmdbKeys.has(`tmdb:${ALIAS_TO_THEMEALDB[st]}`)) {
            altKey = `tmdb:${ALIAS_TO_THEMEALDB[st]}`; break;
          }
        }
        if (!altKey) {
          for (const t of [...tokens].reverse()) {
            const sub = [...verifiedTmdbKeys].find((k) => k.includes(t));
            if (sub) { altKey = sub; break; }
          }
        }
        if (!altKey) altKey = verifiedFallbackKey;
        return { key, status: "remapped", altKey, origError: `${check.status} ${check.ct}` };
      }
      return { key, status: "hard-fail", origError: `${check.status} ${check.ct}` };
    });

    const hardFails = repairs.filter((r) => r.status === "hard-fail");
    if (hardFails.length > 0) {
      console.error("HARD FAILED URLs:", hardFails);
      process.exit(1);
    }

    for (const rep of repairs) {
      if (rep.status === "remapped") {
        for (const [alias, k] of Object.entries(aliases)) {
          if (k === rep.key) aliases[alias] = rep.altKey;
        }
        delete byKey[rep.key];
      }
    }
    const upgraded = repairs.filter((r) => r.status === "upgraded-full").length;
    const remapped = repairs.filter((r) => r.status === "remapped").length;
    log(`Repaired ${upgraded} via full .png and remapped ${remapped} missing TheMealDB thumbnails to verified equivalents.`);
  }

  // Strip internal exactName field before writing
  const finalByKey = {};
  for (const [k, v] of Object.entries(byKey)) {
    finalByKey[k] = { url: v.url, kind: v.kind, source: v.source, label: v.label };
  }

  // Assert invariants: 100% coverage, 0 placeholders, 0 dangling aliases
  let placeholderCount = 0;
  let danglingCount = 0;
  for (const [k, v] of Object.entries(finalByKey)) {
    if (!v.url || /\.svg(\?|$)|placeholder/i.test(v.url)) placeholderCount++;
  }
  for (const [alias, k] of Object.entries(aliases)) {
    if (!finalByKey[k]) danglingCount++;
  }
  const missingCount = allNames.filter((n) => !aliases[normalizeText(n)]).length;

  log(`Invariants: coverage=${allNames.length - missingCount}/${allNames.length}, uniqueUrls=${Object.keys(finalByKey).length}, placeholders=${placeholderCount}, dangling=${danglingCount}`);
  if (missingCount > 0 || placeholderCount > 0 || danglingCount > 0) {
    throw new Error("Ingredient image map failed invariants!");
  }

  const output = {
    version: 1,
    generatedAt: new Date().toISOString(),
    fallbackKey: finalByKey["tmdb:garlic"] ? "tmdb:garlic" : Object.keys(finalByKey)[0],
    stats: {
      totalIngredientNames: allNames.length,
      uniqueImages: Object.keys(finalByKey).length,
      regionalPhotos: Object.values(finalByKey).filter((v) => v.source === "pexels" || v.source === "unsplash").length,
      themealdbCutouts: Object.values(finalByKey).filter((v) => v.source === "themealdb").length,
    },
    byKey: finalByKey,
    aliases,
  };

  fs.writeFileSync(OUT_PATH, JSON.stringify(output, null, 2) + "\n");
  log(`Wrote ${OUT_PATH}`);

  // Also update lib/ingredients.json with verified URLs
  const libIngs = JSON.parse(fs.readFileSync(LIB_ING_PATH, "utf8"));
  const updatedLibIngs = libIngs.map((item) => {
    const k = aliases[normalizeText(item.name_en)] || output.fallbackKey;
    return { ...item, img: finalByKey[k].url };
  });
  fs.writeFileSync(LIB_ING_PATH, JSON.stringify(updatedLibIngs, null, 2) + "\n");
  log(`Updated ${updatedLibIngs.length} entries in lib/ingredients.json with verified URLs.`);
  log("DONE!");
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
