"use client";

import React, { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, X, Sparkles, BookOpen, AlertCircle, RotateCcw } from "lucide-react";
import Navbar from "./Navbar";
import CategoryFilters from "./CategoryFilters";
import RecipesGrid from "./RecipesGrid";
import AIChefModal from "./AIChefModal";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { getRecipes } from "../app/actions/recipes";
import {
  SEED_RECIPES,
  getSeedCategories,
  normalizeIngredient,
} from "../data/recipesData";

type ApiRecipe = {
  id: number;
  slug: string;
  title_en: string;
  title_bn: string;
  image: string;
  cuisine: string;
  category: string;
  foodCategory?: string | null;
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
};

const SEED_FALLBACK: ApiRecipe[] = SEED_RECIPES.map((s) => ({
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
}));

export default function AllRecipesClient({
  initialRecipes = [],
  initialCategories = [],
  initialTotal = 0,
}: {
  initialRecipes?: ApiRecipe[];
  initialCategories?: {
    name: string;
    count: number;
    type: "category" | "foodCategory";
  }[];
  initialTotal?: number;
}) {
  const { locale, t } = useLanguage();

  const startingRecipes =
    initialRecipes && initialRecipes.length > 0 ? initialRecipes : SEED_FALLBACK;
  const startingCategories =
    initialCategories && initialCategories.length > 0
      ? initialCategories
      : getSeedCategories();

  const [recipes, setRecipes] = useState<ApiRecipe[]>(startingRecipes);
  const [categoryStats, setCategoryStats] = useState(startingCategories);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(
    Math.ceil((initialTotal || startingRecipes.length) / 12) || 1
  );
  const [suggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);

  // Read URL parameters on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get("search");
    const categoryParam = urlParams.get("category");
    const foodCategoryParam = urlParams.get("foodCategory");

    if (searchParam) {
      setSearchQuery(searchParam);
    }
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else if (foodCategoryParam) {
      setSelectedCategory(foodCategoryParam);
    }
  }, []);

  // Debounce search
  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(id);
  }, [searchQuery]);

  const fetchFiltered = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      let cat = selectedCategory;
      let foodCat: string | null = null;

      const selectedCatObj = categoryStats.find((c) => c.name === cat);
      if (selectedCatObj && selectedCatObj.type === "foodCategory") {
        foodCat = cat;
        cat = null;
      }

      const data = await getRecipes({
        search: debouncedSearchQuery,
        category: cat || undefined,
        foodCategory: foodCat || undefined,
        page,
        limit: 12,
      });

      if (data && Array.isArray(data.recipes)) {
        // Respect genuine empty DB results instead of overwriting with seed recipes
        setRecipes(data.recipes);
        setTotalPages(Math.max(1, data.pagination?.totalPages || 1));
        if (data.categoryStats) setCategoryStats(data.categoryStats);
        return;
      }
      throw new Error("Invalid recipe response");
    } catch {
      setFetchError(
        t(
          "Live catalog query failed — showing local recipes instead.",
          "লাইভ ক্যাটালগ লোড ব্যর্থ হয়েছে — লোকাল রেসিপি দেখানো হচ্ছে।"
        )
      );
      let filtered = [...SEED_FALLBACK];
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
        const term = selectedCategory.toLowerCase();
        filtered = filtered.filter(
          (r) =>
            r.category.toLowerCase() === term ||
            (r.foodCategory || "").toLowerCase() === term
        );
      }

      setRecipes(filtered.slice((page - 1) * 12, page * 12));
      setTotalPages(Math.ceil(filtered.length / 12) || 1);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchQuery, selectedCategory, page, categoryStats, t]);

  useEffect(() => {
    fetchFiltered();
  }, [debouncedSearchQuery, selectedCategory, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const clearFilters = () => {
    setSearchQuery("");
    setDebouncedSearchQuery("");
    setSelectedCategory(null);
    setPage(1);
    window.history.replaceState({}, "", "/recipes");
  };

  return (
    <div className={`min-h-screen bg-stone-50 text-stone-900 ${locale === "bn" ? "font-bangla" : ""}`}>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        suggestions={suggestions}
        showSuggestions={showSuggestions}
        setShowSuggestions={setShowSuggestions}
        handleSearchEnter={() => {
          setDebouncedSearchQuery(searchQuery);
          setPage(1);
        }}
        onSelectSuggestion={(s) => {
          window.location.href = `/recipes/${s.slug}`;
        }}
        onOpenAIChef={() => setIsAIChefOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header with Title & AI Chef Shortcut */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-stone-200">
          <div className="max-w-[65ch]">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 text-xs font-semibold mb-2 border border-stone-200">
              <BookOpen size={13} />
              <span>{t("Recipe Catalog", "রেসিপি ক্যাটালগ")}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight">
              {t("Explore All Recipes", "সব রেসিপি অন্বেষণ করুন")}
            </h1>
            <p className="text-sm text-stone-600 mt-1 leading-relaxed">
              {t(
                "Filter by category, dietary goal, or prep time with complete nutrition macros and step timers.",
                "কুইজিন, ডায়েট ও রান্নার সময় অনুযায়ী ব্রাউজ করুন পুষ্টিমান ও টাইমারসহ।"
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAIChefOpen(true)}
            className="min-h-[44px] px-4 py-2 rounded-md bg-orange-700 hover:bg-orange-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2 self-start md:self-auto active:scale-[0.98]"
          >
            <Sparkles size={14} />
            <span>{t("AI Chef Studio", "এআই শেফ স্টুডিও")}</span>
          </button>
        </header>

        {/* Error Banner with Retry */}
        {fetchError && (
          <div
            role="alert"
            className="mb-6 p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-900"
          >
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-amber-700 shrink-0" />
              <span>{fetchError}</span>
            </div>
            <button
              type="button"
              onClick={fetchFiltered}
              className="min-h-[36px] px-3 py-1.5 rounded-md bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw size={12} />
              <span>{t("Retry", "আবার চেষ্টা")}</span>
            </button>
          </div>
        )}

        {/* Category Filter Pills & Search */}
        <section className="mb-8 space-y-4">
          <CategoryFilters
            locale={locale}
            categoryStats={categoryStats}
            selectedCategory={selectedCategory}
            setSelectedCategory={(cat) => {
              setSelectedCategory(cat);
              setPage(1);
            }}
            showChipCounts={true}
            clearFilters={clearFilters}
          />

          {/* Active filter summary & clear button */}
          {(selectedCategory || debouncedSearchQuery) && (
            <div className="flex items-center justify-between bg-white px-3.5 py-2 rounded-md border border-stone-200 text-xs">
              <div className="flex items-center gap-2 font-medium text-stone-700 flex-wrap">
                <span>{t("Active filter:", "সক্রিয় ফিল্টার:")}</span>
                {selectedCategory && (
                  <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-800 border border-stone-300 font-medium">
                    {selectedCategory}
                  </span>
                )}
                {debouncedSearchQuery && (
                  <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-800 border border-stone-200">
                    &quot;{debouncedSearchQuery}&quot;
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-[36px] px-2.5 text-xs font-semibold text-stone-700 hover:text-stone-900 flex items-center gap-1 rounded hover:bg-stone-100 transition-colors"
              >
                <X size={13} />
                <span>{t("Clear", "মুছুন")}</span>
              </button>
            </div>
          )}
        </section>

        {/* Recipes Grid */}
        <section>
          <RecipesGrid
            recipes={recipes}
            loading={loading}
            locale={locale}
            searchQuery={debouncedSearchQuery}
            onResetFilters={
              selectedCategory || debouncedSearchQuery ? clearFilters : undefined
            }
            onOpenAIChef={() => setIsAIChefOpen(true)}
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-stone-200 bg-white disabled:opacity-40 text-stone-700 hover:bg-stone-100 transition-colors"
                aria-label={t("Previous Page", "আগের পৃষ্ঠা")}
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-xs sm:text-sm font-semibold text-stone-700 px-4 tabular-nums">
                {locale === "bn"
                  ? `পৃষ্ঠা ${toBengaliNumber(page)} / ${toBengaliNumber(totalPages)}`
                  : `Page ${page} of ${totalPages}`}
              </span>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-stone-200 bg-white disabled:opacity-40 text-stone-700 hover:bg-stone-100 transition-colors"
                aria-label={t("Next Page", "পরের পৃষ্ঠা")}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </section>
      </main>

      {/* AI Chef Modal */}
      <AIChefModal
        isOpen={isAIChefOpen}
        onClose={() => setIsAIChefOpen(false)}
      />
    </div>
  );
}
