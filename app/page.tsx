"use client";

import React, { useState, useEffect, useMemo } from "react";
import Navbar from "@/components/Navbar";
import PantryFilter from "@/components/PantryFilter";
import ModeSwitcher from "@/components/ModeSwitcher";
import RecipeCard from "@/components/RecipeCard";
import RecipeModal from "@/components/RecipeModal";
import AIChefModal from "@/components/AIChefModal";
import { RECIPES, filterAndRankRecipes, scoreRecipeByPantry } from "@/data/recipes";
import { Recipe, DecisionMode, ScoredRecipe } from "@/types/culinary";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import {
  Sparkles,
  Search,
  Filter,
  RotateCcw,
  ChefHat,
  Clock,
  ArrowRight,
  SlidersHorizontal,
  X,
  CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  const { locale, t } = useLanguage();

  // Mode switcher state
  const [currentMode, setCurrentMode] = useState<DecisionMode>("pantry-match");

  // Pantry state persisted in localStorage
  const [selectedPantry, setSelectedPantry] = useState<string[]>([]);
  const [isClientLoaded, setIsClientLoaded] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Modal states
  const [activeModalRecipe, setActiveModalRecipe] = useState<Recipe | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);

  // Mobile drawer state
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Load pantry from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wtc_selected_pantry");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSelectedPantry(parsed);
        }
      }
    } catch {
      // Ignore localStorage parse error
    }
    setIsClientLoaded(true);
  }, []);

  // Save pantry to localStorage
  useEffect(() => {
    if (isClientLoaded) {
      try {
        localStorage.setItem("wtc_selected_pantry", JSON.stringify(selectedPantry));
      } catch {}
    }
  }, [selectedPantry, isClientLoaded]);

  // Autocomplete search suggestions
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }
    const q = searchQuery.toLowerCase().trim();
    const matched = RECIPES.filter(
      (r) =>
        r.title_en.toLowerCase().includes(q) ||
        r.title_bn.includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.tags.some((tag) => tag.toLowerCase().includes(q))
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

  // Handle pantry chip toggling
  const handleTogglePantryItem = (item: string) => {
    const trimmed = item.trim();
    if (!trimmed) return;
    setSelectedPantry((prev) => {
      const exists = prev.some((p) => p.toLowerCase() === trimmed.toLowerCase());
      if (exists) {
        return prev.filter((p) => p.toLowerCase() !== trimmed.toLowerCase());
      } else {
        return [...prev, trimmed];
      }
    });
  };

  const handleClearPantry = () => {
    setSelectedPantry([]);
  };

  // Filter and dynamic ranking
  const filteredScoredRecipes = useMemo(() => {
    return filterAndRankRecipes(RECIPES, {
      mode: currentMode,
      searchQuery,
      selectedPantry,
    });
  }, [currentMode, searchQuery, selectedPantry]);

  // Open recipe modal
  const handleCookThis = (recipe: Recipe) => {
    setActiveModalRecipe(recipe);
    setIsRecipeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-bangla transition-colors">
      {/* Global Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        suggestions={suggestions}
        showSuggestions={showSuggestions}
        setShowSuggestions={setShowSuggestions}
        handleSearchEnter={() => {
          const el = document.getElementById("recipes-grid");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        onSelectSuggestion={(s) => {
          const found = RECIPES.find((r) => r.slug === s.slug);
          if (found) {
            handleCookThis(found);
          } else {
            window.location.href = `/recipes/${s.slug}`;
          }
        }}
        onOpenAIChef={() => setIsAIChefOpen(true)}
      />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Above-the-Fold Sharp Utility Value Proposition */}
        <section className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg p-5 sm:p-7 shadow-xs">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-900/60">
              <ChefHat size={13} className="text-orange-600" />
              <span>{t("Pantry-First Decision Engine", "প্যান্ট্রি-ফার্স্ট রেসিপি ডিসিশন")}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
              {t(
                "Instant Meal Ideas From Ingredients Already in Your Pantry",
                "রান্নাঘরে থাকা উপকরণ দিয়েই তাৎক্ষণিক খাবারের সঠিক সিদ্ধান্ত"
              )}
            </h1>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {t(
                "No vague quizzes or endless browsing. Tap what you have in your fridge or kitchen right now to instantly unlock cookable recipes with exact match scores.",
                "কোনো জটিল কুইজ বা অহেতুক স্ক্রলিং নয়। আপনার রান্নাঘরে যে উপকরণগুলো এই মুহূর্তে আছে তাতে ট্যাপ করুন — সাথে সাথে দেখুন কোন খাবারগুলো এখনই রান্না করা সম্ভব।"
              )}
            </p>
          </div>

          {/* Frictionless Mode Switcher */}
          <div className="mt-5 pt-5 border-t border-stone-200 dark:border-stone-800">
            <ModeSwitcher
              currentMode={currentMode}
              onSelectMode={(mode) => setCurrentMode(mode)}
            />
          </div>
        </section>

        {/* Mobile Pantry Filter Quick Trigger Bar */}
        <div className="lg:hidden flex items-center justify-between p-3 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg shadow-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">
              {selectedPantry.length > 0
                ? `${selectedPantry.length} ${t("items in pantry", "উপকরণ যুক্ত")}`
                : t("Kitchen items unselected", "কোনো উপকরণ যুক্ত নেই")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="px-3 py-1.5 rounded-md text-xs font-medium bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 flex items-center gap-1.5"
          >
            <SlidersHorizontal size={13} />
            <span>{t("Select Pantry Items", "উপকরণ বাছাই")}</span>
          </button>
        </div>

        {/* Mobile Filter Drawer Modal */}
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex flex-col justify-end lg:hidden">
            <div className="bg-white dark:bg-stone-900 rounded-t-xl border-t border-stone-200 dark:border-stone-800 max-h-[85vh] overflow-y-auto p-4 space-y-4 shadow-2xl animate-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200 dark:border-stone-800">
                <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  {t("Select Kitchen Ingredients", "রান্নাঘরের উপকরণ")}
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 rounded-md text-stone-500 hover:text-stone-900"
                >
                  <X size={18} />
                </button>
              </div>

              <PantryFilter
                selectedPantry={selectedPantry}
                onToggleIngredient={handleTogglePantryItem}
                onClearPantry={handleClearPantry}
                matchCount={filteredScoredRecipes.length}
              />

              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-2.5 rounded-md bg-orange-600 text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <span>{t("Apply & View Recipes", "রেসিপি দেখুন")}</span>
                <span>({filteredScoredRecipes.length})</span>
              </button>
            </div>
          </div>
        )}

        {/* Workstation Split Layout (Sticky Left Filter on Desktop, Dense Grid on Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Desktop Sticky Pantry Filter Workstation */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-20">
            <PantryFilter
              selectedPantry={selectedPantry}
              onToggleIngredient={handleTogglePantryItem}
              onClearPantry={handleClearPantry}
              matchCount={filteredScoredRecipes.length}
            />

            {/* AI Generator Teaser Card */}
            <div className="mt-4 p-4 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 dark:text-stone-200">
                <Sparkles size={13} className="text-orange-600" />
                <span>{t("Custom Dish Generator", "কাস্টম রেসিপি বানান")}</span>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed">
                {t(
                  "Have unusual ingredients or specific diet rules? Ask our AI Chef to formulate an exact recipe with timers and macro breakdown.",
                  "ভিন্ন কোনো উপকরণ বা নির্দিষ্ট ডায়েটের খাবার চান? এআই শেফ দিয়ে তাৎক্ষণিক তৈরি করুন।"
                )}
              </p>
              <button
                type="button"
                onClick={() => setIsAIChefOpen(true)}
                className="w-full py-1.5 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white dark:bg-stone-100 dark:text-stone-900 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{t("Open AI Chef Studio", "এআই শেফ স্টুডিও")}</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </aside>

          {/* Right Column: High-Density Recipe Stream */}
          <main id="recipes-grid" className="lg:col-span-8 space-y-4">
            {/* Header Control Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-stone-200 dark:border-stone-800">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
                    {currentMode === "pantry-match"
                      ? selectedPantry.length > 0
                        ? t("Pantry Match Recommendations", "প্যান্ট্রি উপকরণের সেরা ম্যাচ")
                        : t("All Everyday Recipes", "সব দৈনন্দিন রেসিপি")
                      : currentMode === "quick-20"
                      ? t("Fast Dinners (Under 20 Mins)", "২০ মিনিটের দ্রুত রান্না")
                      : currentMode === "one-pot"
                      ? t("One-Pot & Minimal Dish Meals", "ওয়ান-পট পরিচ্ছন্ন রান্না")
                      : currentMode === "comfort-desi"
                      ? t("Desi Comfort Classics", "চিরায়ত দেশীয় রান্না")
                      : t("High Protein Fuel Meals", "উচ্চ প্রোটিন পুষ্টিকর খাবার")}
                  </h2>
                </div>

                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  {selectedPantry.length > 0 ? (
                    locale === "bn" ? (
                      <span>
                        উপকরণ মিল অনুযায়ী সাজানো — মোট{" "}
                        <strong className="text-stone-800 dark:text-stone-200 font-mono">
                          {toBengaliNumber(filteredScoredRecipes.length)}
                        </strong>
                        টি রেসিপি
                      </span>
                    ) : (
                      <span>
                        Ranked by pantry overlap —{" "}
                        <strong className="text-stone-800 dark:text-stone-200 font-mono">
                          {filteredScoredRecipes.length}
                        </strong>{" "}
                        meals found
                      </span>
                    )
                  ) : (
                    <span>
                      {locale === "bn"
                        ? `মোট ${toBengaliNumber(filteredScoredRecipes.length)}টি মানসম্মত রেসিপি প্রদর্শিত হচ্ছে`
                        : `Showing ${filteredScoredRecipes.length} chef-crafted dishes`}
                    </span>
                  )}
                </p>
              </div>

              {/* Reset or Clear Filters pill if active */}
              {(selectedPantry.length > 0 || searchQuery || currentMode !== "pantry-match") && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPantry([]);
                    setSearchQuery("");
                    setCurrentMode("pantry-match");
                  }}
                  className="self-start sm:self-auto inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 font-medium py-1 px-2 rounded hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                >
                  <RotateCcw size={12} />
                  <span>{t("Reset all filters", "সব ফিল্টার মুছুন")}</span>
                </button>
              )}
            </div>

            {/* Recipe Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
            {filteredScoredRecipes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredScoredRecipes.map((item, idx) => (
                  <RecipeCard
                    key={item.recipe.id}
                    recipe={item.recipe}
                    matchPercent={item.matchPercent}
                    matchedCount={item.matchedCount}
                    totalIngredients={item.totalIngredients}
                    missingIngredients={item.missingIngredients}
                    onCookThis={handleCookThis}
                    priority={idx < 4}
                  />
                ))}
              </div>
            ) : (
              /* High-utility empty state */
              <div className="text-center py-16 px-4 bg-white dark:bg-stone-900 border border-dashed border-stone-300 dark:border-stone-800 rounded-lg">
                <ChefHat size={36} className="mx-auto text-stone-400 mb-3" />
                <h3 className="text-base font-bold text-stone-800 dark:text-stone-200">
                  {t("No exact recipe matches this combination", "এই সংমিশ্রণে হুবহু রেসিপি পাওয়া যায়নি")}
                </h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto mt-1 mb-5">
                  {t(
                    "Try unchecking one ingredient or launch our AI Recipe Studio to create a customized dish with what you have.",
                    "একটি উপকরণ কমিয়ে দেখুন অথবা আপনার হাতের কাছে থাকা উপকরণগুলো দিয়ে এআই শেফকে কাস্টম রেসিপি বানাতে বলুন।"
                  )}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleClearPantry}
                    className="px-3.5 py-2 rounded-md bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-medium transition-colors"
                  >
                    {t("Clear Pantry", "উপকরণ মুছুন")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAIChefOpen(true)}
                    className="px-4 py-2 rounded-md bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Sparkles size={13} />
                    <span>{t("Generate Custom with AI", "এআই দিয়ে বানান")}</span>
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Interactive Recipe Modal (Serving Scaler, Ingredients Checklist, Cooking Mode Trigger) */}
      <RecipeModal
        recipe={activeModalRecipe}
        isOpen={isRecipeModalOpen}
        onClose={() => setIsRecipeModalOpen(false)}
      />

      {/* AI Chef Studio Modal */}
      <AIChefModal
        isOpen={isAIChefOpen}
        onClose={() => setIsAIChefOpen(false)}
        initialIngredients={selectedPantry.length > 0 ? selectedPantry : ["Egg", "Chicken", "Onion"]}
        onRecipeSaved={() => {
          setIsAIChefOpen(false);
        }}
      />
    </div>
  );
}
