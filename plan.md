# whattoCook? — AI-Powered Bilingual Recipe & Culinary Agent Overhaul (`plan.md`)

**Application:** `whattoCook?` (`whattocook-niloy.vercel.app`)  
**Stack:** Next.js, TypeScript, Tailwind CSS, Gemini / OpenAI Structured Outputs (with Resilient Local AI Simulation Engine), Bilingual (`Inter` + `Hind Siliguri`)  
**Objective:** Transform `whattoCook?` from a 3-recipe prototype into a flagship **AI-Powered Bilingual Culinary & Nutrition Agent** that proves real-world AI product engineering for Senior Software Engineer applications.

---

## 1. Critical Bugs & Prototype Giveaways to Fix Immediately

1. **Fix the `"3 Recipes"` Hero Badge & Empty Featured Grid:**
   - Replace `3 Recipes` in the Hero stats with realistic capabilities: `24+ Curated Regional & Global Recipes`, `∞ Custom AI-Generated Meals`, and `EN / বাংলা Bilingual Engine`.
   - Build a rich, strongly-typed **Bilingual Seed Dataset (`src/data/recipesSeedData.ts`)** containing **16 complete, mouth-watering recipes** (covering Bangladeshi/South Asian classics like *Bhuna Khichuri*, *Chicken Roast*, *Shorshe Ilish*, *Chana Masala*, *Egg Curry*, alongside global staples like *Garlic Butter Pasta*, *High-Protein Chicken Bowl*, *Shakshuka*, and *Stir-Fry Noodles*).
   - Every recipe must include **both English (`en`) and Bangla (`bn`)** titles, descriptions, ingredient lists, and step-by-step cooking instructions, plus high-resolution Unsplash food photography thumbnails, prep/cook time, difficulty, spice level, and full macro-nutrition (`calories`, `protein`, `carbs`, `fat`).
   - Populate the Category `<select>` and filter pills (`All`, `Bangladeshi Classics`, `Quick < 20 Mins`, `High Protein`, `Vegetarian`, `Street Food`) so the Featured Recipes grid *never* renders an empty `<div>`.

2. **Upgrade the Hero Ingredient Matcher into an Interactive "Smart Pantry":**
   - Directly inside the Hero section, render an interactive **Ingredient Selector & Pantry Box**:
     - Categorized quick-select ingredient chips with emojis (`🥚 Egg`, `🍗 Chicken`, `🥔 Potato`, `🍚 Rice`, `🧅 Onion`, `🧄 Garlic`, `🍅 Tomato`, `🫘 Lentils/Dal`, `🌶️ Green Chili`, `🧀 Paneer/Cheese`, `🐟 Fish`, `🥬 Spinach`).
     - As the user clicks ingredients, immediately show:
       1. **Instant Match Score Cards:** Ranked recipes from the curated database showing `% Ingredient Match` (e.g., `90% Match — You have 9/10 ingredients! Missing: Coriander`).
       2. **`✨ Ask AI Chef to Invent a Recipe` Button:** Uses the exact selected ingredients, dietary goal (`High Protein`, `Low Carb`, `Quick Comfort Food`), and language (`English` or `বাংলা`) to generate a tailored structured recipe with nutrition macros and missing-ingredient substitutions.

---

## 2. AI & Agentic Features (To Showcase on Your Resume)

### A. Structured AI Recipe & Macro Generator (`AIChefModal.tsx` or Inline Studio)
- Allow users to input any combination of ingredients + cooking time constraint + dietary preference.
- Connect to an API route (`/api/generate-recipe` using Gemini / OpenAI structured JSON schema) **with an automatic, zero-latency intelligent synthesis fallback** so even if an API key isn't configured or hits quota, the user still gets a rich, dynamically synthesized structured recipe based on their exact selected ingredients!
- Display the structured output in a sleek dashboard card:
  - **Generated Dish Title (EN & বাংলা)**
  - **Macro Breakdown Bar:** `Calories (kcal)`, `Protein (g)`, `Carbs (g)`, `Fats (g)`
  - **Smart Substitutions Box:** Explains what to use if the user is missing an ingredient.
  - **Step-by-Step Interactive Checklist:** Users can check off steps as they cook, complete with built-in **Interactive Kitchen Countdown Timers** (e.g., clicking `[⏱️ Start 8m Simmer Timer]` starts a live countdown widget).

### B. Rich Recipe Cards (`RecipeCard.tsx`)
Every recipe card on `/` and `/recipes` must feature:
1. **16:9 High-Resolution Food Photography Thumbnail** (`next/image` or optimized `<img>` with fallback).
2. **Top Overlay Badges:**
   - Top-Left: Cuisine / Dietary Tag (`🇧🇩 Deshi Classic`, `⚡ 15-Min Meal`, `💪 High Protein`)
   - Top-Right: Match Percentage Pill (`100% Pantry Match` when filtering by ingredients) or Prep Time (`25 mins`).
3. **Card Content:**
   - Bilingual-ready Title & 2-line appetizing summary
   - Macro & Spice Pills (`🔥 Medium Spice`, `420 kcal`, `32g Protein`)
   - Ingredient preview chips (`Chicken`, `Onion`, `Ginger`, `+4 more`)
   - `"Cook This Now →"` button opening the full interactive **Cooking Mode & Step-by-Step Drawer/Page**.

---

## 3. Route-by-Route Verification Checklist

1. **`/` (Landing & Interactive AI Pantry):**
   - Sticky Navbar with instant **Language Switcher (`EN | বাংলা`)** that translates UI labels and recipe content seamlessly using `Inter` and `Hind Siliguri`.
   - Interactive Pantry Ingredient Selector in the Hero with live recipe matching.
   - `"✨ Generate Custom AI Meal"` Studio section.
   - Populated Featured Recipes grid (16 rich recipes, category tabs, search, and sort).
2. **`/recipes` (Full Recipe Explorer):**
   - Complete filterable catalog by Ingredients on hand, Cuisine, Max Prep Time (`< 15m`, `< 30m`, `< 60m`), Dietary Goal, and Difficulty.
3. **`/recipes/[id]` or Interactive Cooking Drawer:**
   - Full recipe view with Servings Scaler (`1x`, `2x`, `4x` — dynamically multiplies ingredient quantities!), interactive step checkboxes, built-in step timers, nutritional chart, and `"Copy Shopping List"` button.
4. **`/request-recipe` (AI Recipe Request & Community Submission):**
   - Upgrade `/request-recipe` so users can either generate an instant AI recipe on the spot or submit a community recipe that persists in `localStorage` and immediately appears in the catalog.