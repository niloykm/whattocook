"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  Search,
  ArrowRight,
  ClipboardList,
  Sparkles,
  BookOpen,
  Filter,
} from "lucide-react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RecipeCardApi from "../components/RecipeCardApi";
import IngredientMatchRecipeCard from "../components/IngredientMatchRecipeCard";
import AIChefModal from "../components/AIChefModal";
import { useLanguage, toBengaliNumber } from "../components/LanguageProvider";
import {
  SEED_RECIPES,
  getSeedCategories,
  matchRecipesByPantry,
  normalizeIngredient,
} from "../data/recipesData";
import { GeneratedRecipe } from "../lib/aiChefEngine";

type ApiRecipe = {
  id: number;
  slug: string;
  title_en: string;
  title_bn: string;
  image: string;
  cuisine: string;
  category: string;
  foodCategory?: string;
  difficulty: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  createdAt: string;
  macros?: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  spiceLevel?: {
    en: string;
    bn: string;
  };
  ingredients?: any[];
  steps?: any[];
};

// Initial seed mapping to guarantee zero empty states
const INITIAL_SEED_RECIPES: ApiRecipe[] = SEED_RECIPES.map((s) => ({
  id: s.id,
  slug: s.slug,
  title_en: s.title_en,
  title_bn: s.title_bn,
  image: s.image,
  cuisine: s.cuisine,
  category: s.category,
  foodCategory: s.foodCategory,
  difficulty: s.difficulty,
  prep_time: s.prep_time,
  cook_time: s.cook_time,
  servings: s.servings,
  createdAt: s.createdAt,
  macros: s.macros,
  spiceLevel: s.spiceLevel,
  ingredients: s.ingredients.map((ing, i) => ({
    id: i + 1,
    ingredient_id: i + 1,
    quantity: String(ing.quantity),
    unit_en: ing.unit_en,
    unit_bn: ing.unit_bn,
    notes_en: ing.notes?.en || null,
    notes_bn: ing.notes?.bn || null,
    ingredient: {
      id: i + 1,
      name_en: ing.name.en,
      name_bn: ing.name.bn,
      img: "https://www.themealdb.com/images/ingredients/Lime.png",
    },
  })),
}));

export default function Page() {
  const { locale, setLocale, t } = useLanguage();

  // Recipes State initialized with Seed Recipes so page never renders empty
  const [apiRecipes, setApiRecipes] = useState<ApiRecipe[]>(INITIAL_SEED_RECIPES);
  const [apiRecipesLoading, setApiRecipesLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Category filter state initialized with full seed categories
  const [categoryStats, setCategoryStats] = useState(getSeedCategories());
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Pantry State for Smart Pantry Hero Matcher
  const [pantry, setPantry] = useState<string[]>([]);
  const [ingredientSearchResults, setIngredientSearchResults] = useState<any[]>([]);
  const [ingredientSearchLoading, setIngredientSearchLoading] = useState(false);
  const [searchActivated, setSearchActivated] = useState(false);

  // AI Chef Studio Modal State
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);
  const [aiChefIngredients, setAiChefIngredients] = useState<string[]>([]);

  // Listen for global navbar event to trigger AI Chef Studio
  useEffect(() => {
    const handleOpenAIChef = () => {
      setAiChefIngredients(pantry.length > 0 ? pantry : ["Egg", "Chicken", "Onion", "Garlic"]);
      setIsAIChefOpen(true);
    };

    window.addEventListener("wtc_open_ai_chef", handleOpenAIChef);
    return () => window.removeEventListener("wtc_open_ai_chef", handleOpenAIChef);
  }, [pantry]);

  // Debounce search query
  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);
    return () => clearTimeout(id);
  }, [searchQuery]);

  // Autocomplete suggestions
  useEffect(() => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    const q = searchQuery.toLowerCase().trim();
    const matched = INITIAL_SEED_RECIPES.filter(
      (r) =>
        r.title_en.toLowerCase().includes(q) ||
        r.title_bn.includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
    ).slice(0, 5);

    setSuggestions(
      matched.map((r) => ({
        label: r.title_en,
        label_bn: r.title_bn,
        slug: r.slug,
        type: "recipe",
      }))
    );
  }, [searchQuery]);

  // Fetch API recipes when search or category changes, gracefully falling back to memory
  useEffect(() => {
    const fetchApiRecipes = async () => {
      try {
        const params = new URLSearchParams();
        if (debouncedSearchQuery) params.append("search", debouncedSearchQuery);
        if (selectedCategory) params.append("category", selectedCategory);

        const response = await fetch(`/api/recipes?${params.toString()}`);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data.recipes) && data.recipes.length > 0) {
            setApiRecipes(data.recipes);
            if (data.categoryStats && data.categoryStats.length > 0) {
              setCategoryStats(data.categoryStats);
            }
            return;
          }
        }
      } catch {
        // Fallback to client-side filtering
      }

      // In-memory fallback
      let filtered = [...INITIAL_SEED_RECIPES];
      if (debouncedSearchQuery) {
        const term = normalizeIngredient(debouncedSearchQuery);
        filtered = filtered.filter(
          (r) =>
            normalizeIngredient(r.title_en).includes(term) ||
            normalizeIngredient(r.title_bn).includes(term) ||
            normalizeIngredient(r.cuisine).includes(term) ||
            normalizeIngredient(r.category).includes(term)
        );
      }

      if (selectedCategory) {
        const cat = selectedCategory.toLowerCase();
        filtered = filtered.filter(
          (r) =>
            r.category.toLowerCase() === cat ||
            (r.foodCategory && r.foodCategory.toLowerCase() === cat)
        );
      }

      setApiRecipes(filtered);
    };

    fetchApiRecipes();
  }, [debouncedSearchQuery, selectedCategory]);

  // Pantry Management
  const addPantryItem = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (pantry.map((p) => p.toLowerCase()).includes(trimmed.toLowerCase())) return;
    setPantry((prev) => [...prev, trimmed]);
  };

  const removePantryItem = (idx: number) => {
    setPantry((prev) => prev.filter((_, i) => i !== idx));
  };

  const clearPantry = () => {
    setPantry([]);
    setIngredientSearchResults([]);
    setSearchActivated(false);
  };

  // Find recipes by ingredients
  const handleFind = () => {
    if (pantry.length === 0) return;
    setSearchActivated(true);
    setIngredientSearchLoading(true);

    const matches = matchRecipesByPantry(pantry, SEED_RECIPES);
    const scored = matches.map((m) => ({
      recipe: {
        id: m.recipe.id,
        slug: m.recipe.slug,
        title_en: m.recipe.title_en,
        title_bn: m.recipe.title_bn,
        image: m.recipe.image,
        cuisine: m.recipe.cuisine,
        category: m.recipe.category,
        difficulty: m.recipe.difficulty,
        prep_time: m.recipe.prep_time,
        cook_time: m.recipe.cook_time,
        servings: m.recipe.servings,
        createdAt: m.recipe.createdAt,
        macros: m.recipe.macros,
      },
      matchPercent: m.matchPercent,
      matchedCount: m.matchedCount,
      totalIngredients: m.totalIngredients,
      missingCount: m.missingCount,
      missingIngredients: m.missingIngredients,
      substitutions: m.missingSubstitutions,
    }));

    setIngredientSearchResults(scored);
    setIngredientSearchLoading(false);

    setTimeout(() => {
      const el = document.getElementById("results-section");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleOpenAIChef = (ingredientsToPass: string[]) => {
    setAiChefIngredients(ingredientsToPass.length > 0 ? ingredientsToPass : pantry);
    setIsAIChefOpen(true);
  };

  const handleSearchEnter = () => {
    setDebouncedSearchQuery(searchQuery);
    setTimeout(() => {
      const el = document.getElementById("recipes-section");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen selection:bg-red-100 selection:text-red-600 bg-[#fafafa] font-bangla">
      {/* Unified Global Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        suggestions={suggestions}
        showSuggestions={showSuggestions}
        setShowSuggestions={setShowSuggestions}
        handleSearchEnter={handleSearchEnter}
        onSelectSuggestion={(s) => {
          window.location.href = `/recipes/${s.slug}`;
        }}
        onOpenAIChef={() => handleOpenAIChef(pantry)}
      />

      {/* Hero Section with Interactive Smart Pantry */}
      <Hero
        pantry={pantry}
        onAdd={addPantryItem}
        onRemove={removePantryItem}
        onClear={clearPantry}
        onFind={handleFind}
        onOpenAIChef={handleOpenAIChef}
        onSelectRecipe={(slug) => {
          window.location.href = `/recipes/${slug}`;
        }}
        totalRecipes={24}
      />

      {/* AI Chef Trigger Banner */}
      <div className="max-w-5xl mx-auto px-4 mb-10">
        <div className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 rounded-3xl p-5 sm:p-7 text-white shadow-xl shadow-red-500/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
              <Sparkles size={13} className="text-yellow-200 animate-spin" />
              <span>{t("Custom Culinary AI Generator", "কাস্টম এআই শেফ জেনারেটর")}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              {t("Have specific dietary goals or ingredients?", "নির্দিষ্ট ডায়েট বা উপকরণ দিয়ে রেসিপি বানাতে চান?")}
            </h3>
            <p className="text-xs sm:text-sm text-red-100 font-medium">
              {t(
                "Generate a chef-crafted meal with exact macros, ingredient substitutions, and step-by-step kitchen timers.",
                "তাৎক্ষণিক পুষ্টির হিসাব, বিকল্প উপকরণ এবং রান্নার টাইমারসহ কাস্টম রেসিপি পান।"
              )}
            </p>
          </div>

          <button
            onClick={() => handleOpenAIChef(pantry)}
            className="px-6 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-yellow-50 font-black text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all flex items-center gap-2 shrink-0 active:scale-95"
          >
            <Sparkles size={16} className="text-orange-600" />
            <span>{t("Launch AI Chef Studio", "এআই শেফ চালু করুন")}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-24">
        {/* Ingredient Match Results Section (When user clicks Find My Recipes) */}
        {searchActivated && (
          <section id="results-section" className="mb-14 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {t("Pantry Match Results", "আপনার উপকরণের সাথে মেলা রেসিপি")}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  {locale === "bn"
                    ? `${toBengaliNumber(ingredientSearchResults.length)}টি রেসিপিতে আপনার উপকরণের মিল পাওয়া গেছে`
                    : `Found ${ingredientSearchResults.length} recipes ranked by ingredient match percentage`}
                </p>
              </div>

              <button
                onClick={() => handleOpenAIChef(pantry)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-50 text-orange-700 hover:bg-orange-100 font-bold text-xs border border-orange-200 transition-all self-start sm:self-auto"
              >
                <Sparkles size={14} />
                <span>{t("✨ Invent New with AI", "✨ এআই দিয়ে নতুন বানান")}</span>
              </button>
            </div>

            {ingredientSearchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {ingredientSearchResults.map((result) => (
                  <IngredientMatchRecipeCard
                    key={result.recipe.id}
                    recipe={result.recipe}
                    matchPercent={result.matchPercent}
                    matchedCount={result.matchedCount}
                    totalIngredients={result.totalIngredients}
                    missingCount={result.missingCount}
                    locale={locale}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 p-6">
                <ChefHat size={40} className="mx-auto text-slate-300 mb-3" />
                <h3 className="text-lg font-black text-slate-800">
                  {t("No exact recipe match found", "কোনো হুবহু মিল পাওয়া যায়নি")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1 mb-5">
                  {t(
                    "Try adding common items like Onion, Egg, Garlic, or ask our AI Chef to invent a custom recipe!",
                    "পেঁয়াজ, ডিম বা রসুনের মতো সাধারণ উপকরণ যোগ করুন অথবা এআই শেফকে নতুন রেসিপি তৈরি করতে বলুন!"
                  )}
                </p>
                <button
                  onClick={() => handleOpenAIChef(pantry)}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-all"
                >
                  {t("✨ Ask AI Chef to Invent a Recipe", "✨ এআই শেফ দিয়ে রেসিপি বানান")}
                </button>
              </div>
            )}
          </section>
        )}

        {/* Featured Recipes Section */}
        <section id="recipes-section" className="scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                <span className="text-xs font-black uppercase tracking-wider text-red-600">
                  {t("Curated Collection", "কিউরেটেড কালেকশন")}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {t("Featured Regional & Global Recipes", "নির্বাচিত দেশি ও বিদেশি রেসিপি")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                {t(
                  "Explore 16+ authentic dishes with dynamic servings scaler, cooking timers & macros.",
                  "১৬+ খাঁটি দেশি ও বৈশ্বিক খাবার আবিষ্কার করুন সম্পূর্ণ উপকরণ ও রান্নার টাইমারসহ।"
                )}
              </p>
            </div>

            {/* Category Filter: Desktop Pills + Mobile <select> */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              {/* Desktop Filter Pills */}
              <div className="hidden sm:flex gap-1.5 overflow-x-auto pb-1 max-w-xl scrollbar-hidden">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedCategory === null
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-red-200 hover:text-red-600"
                  }`}
                >
                  {t("All", "সব")}
                </button>

                {categoryStats.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                      selectedCategory === cat.name
                        ? "bg-red-600 text-white shadow-md"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-red-200 hover:text-red-600"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-md text-[10px] ${
                        selectedCategory === cat.name ? "bg-white/20" : "bg-slate-100"
                      }`}
                    >
                      {locale === "bn" ? toBengaliNumber(cat.count) : cat.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Mobile <select> Filter - Always fully populated! */}
              <div className="sm:hidden w-full">
                <select
                  value={selectedCategory ?? ""}
                  onChange={(e) => setSelectedCategory(e.target.value || null)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 shadow-xs outline-none focus:border-red-500"
                >
                  <option value="">{t("All Categories", "সকল ক্যাটাগরি")}</option>
                  {categoryStats.map((cat) => (
                    <option key={cat.name} value={cat.name}>
                      {cat.name} ({locale === "bn" ? toBengaliNumber(cat.count) : cat.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Recipe Grid - Zero Empty State Guaranteed */}
          {apiRecipes.length > 0 ? (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {apiRecipes.map((recipe) => (
                <RecipeCardApi key={recipe.id} recipe={recipe} locale={locale} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 p-6">
              <Search size={44} className="mx-auto text-slate-300 mb-3" />
              <h3 className="text-lg font-black text-slate-800">
                {t("No recipes match your filter", "কোনো রেসিপি পাওয়া যায়নি")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-4">
                {t("Try clearing your search or category filter", "ফিল্টার রিসেট করে আবার চেষ্টা করুন")}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                {t("Reset Filters", "ফিল্টার রিসেট")}
              </button>
            </div>
          )}

          {/* See All Recipes Button */}
          <div className="mt-12 text-center">
            <Link
              href="/recipes"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-800 font-extrabold text-xs sm:text-sm shadow-md hover:shadow-xl transition-all active:scale-95"
            >
              <BookOpen size={16} className="text-red-600" />
              <span>{t("Explore Full Recipe Catalog", "সম্পূর্ণ রেসিপি ক্যাটালগ দেখুন")}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </main>

      {/* Interactive AI Chef Studio Modal */}
      <AIChefModal
        isOpen={isAIChefOpen}
        onClose={() => setIsAIChefOpen(false)}
        initialIngredients={aiChefIngredients}
      />
    </div>
  );
}
