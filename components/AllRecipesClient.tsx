"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, ChefHat, X, Sparkles, BookOpen } from "lucide-react";
import Navbar from "./Navbar";
import CategoryFilters from "./CategoryFilters";
import RecipesGrid from "./RecipesGrid";
import AIChefModal from "./AIChefModal";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { getRecipes } from "../app/actions/recipes";
import { API_PATHS } from "../lib/api-paths";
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
  const { locale, setLocale, t } = useLanguage();

  const startingRecipes =
    initialRecipes && initialRecipes.length > 0 ? initialRecipes : SEED_FALLBACK;
  const startingCategories =
    initialCategories && initialCategories.length > 0
      ? initialCategories
      : getSeedCategories();

  const [recipes, setRecipes] = useState<ApiRecipe[]>(startingRecipes);
  const [categoryStats, setCategoryStats] = useState(startingCategories);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(
    Math.ceil((initialTotal || startingRecipes.length) / 12) || 1
  );
  const [suggestions, setSuggestions] = useState<any[]>([]);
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

  useEffect(() => {
    const fetchFiltered = async () => {
      setLoading(true);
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

        if (data && data.recipes && data.recipes.length > 0) {
          setRecipes(data.recipes);
          setTotalPages(data.pagination.totalPages || 1);
          if (data.categoryStats) setCategoryStats(data.categoryStats);
          return;
        }
      } catch (err) {
        console.warn("Server action failed, using local seed filtering");
      } finally {
        setLoading(false);
      }

      // In-memory fallback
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
        filtered = filtered.filter((r) => r.category.toLowerCase() === term);
      }

      setRecipes(filtered);
      setTotalPages(Math.ceil(filtered.length / 12) || 1);
    };

    fetchFiltered();
  }, [debouncedSearchQuery, selectedCategory, page]);

  const clearFilters = () => {
    setSearchQuery("");
    setDebouncedSearchQuery("");
    setSelectedCategory(null);
    setPage(1);
    window.history.replaceState({}, "", "/recipes");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-bangla">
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

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header with Title & AI Chef Shortcut */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-stone-200 dark:border-stone-800">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold uppercase tracking-wider mb-2 font-mono border border-stone-200 dark:border-stone-700">
              <BookOpen size={13} />
              <span>{t("Recipe Catalog", "রেসিপি ক্যাটালগ")}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              {t("Explore All Recipes", "সব রেসিপি অন্বেষণ করুন")}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
              {t(
                "Filter by category, dietary goal, or prep time with complete nutrition macros and step timers.",
                "কুইজিন, ডায়েট ও রান্নার সময় অনুযায়ী ব্রাউজ করুন পুষ্টিমান ও টাইমারসহ।"
              )}
            </p>
          </div>

          <button
            onClick={() => setIsAIChefOpen(true)}
            className="px-4 py-2 rounded-md bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 font-semibold text-xs shadow-xs transition-all flex items-center gap-1.5 self-start md:self-auto active:scale-95"
          >
            <Sparkles size={14} className="text-orange-500" />
            <span>{t("AI Chef Studio", "এআই শেফ স্টুডিও")}</span>
          </button>
        </header>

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
            <div className="flex items-center justify-between bg-white dark:bg-stone-900 px-3.5 py-2 rounded-md border border-stone-200 dark:border-stone-800 shadow-2xs text-xs">
              <div className="flex items-center gap-2 font-medium text-stone-700 dark:text-stone-300">
                <span>{t("Active filter:", "সক্রিয় ফিল্টার:")}</span>
                {selectedCategory && (
                  <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 font-mono text-[11px]">
                    {selectedCategory}
                  </span>
                )}
                {debouncedSearchQuery && (
                  <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-mono text-[11px]">
                    &quot;{debouncedSearchQuery}&quot;
                  </span>
                )}
              </div>
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 flex items-center gap-1"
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
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2.5 rounded-xl border border-slate-200 bg-white disabled:opacity-40 text-slate-700 hover:bg-slate-50 transition-colors"
                aria-label="Previous Page"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-xs sm:text-sm font-extrabold text-slate-700 px-4">
                {locale === "bn"
                  ? `পৃষ্ঠা ${toBengaliNumber(page)} এর ${toBengaliNumber(totalPages)}`
                  : `Page ${page} of ${totalPages}`}
              </span>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2.5 rounded-xl border border-slate-200 bg-white disabled:opacity-40 text-slate-700 hover:bg-slate-50 transition-colors"
                aria-label="Next Page"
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
