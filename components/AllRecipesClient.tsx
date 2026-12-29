"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CaretLeft,
  CaretRight,
  X,
  Sparkle,
  BookOpen,
  ArrowCounterClockwise,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CategoryFilters from "./CategoryFilters";
import RecipesGrid from "./RecipesGrid";
import AIChefModal from "./AIChefModal";
import {
  RECIPES,
  getCatalogFacetStats,
  CatalogFacets,
  normalizeIngredient,
} from "@/data/recipesData";
import { useSafeReducedMotion } from "@/lib/motion";

type ApiRecipe = {
  id: number;
  slug: string;
  title_en: string;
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

const PAGE_SIZE = 12;

export default function AllRecipesClient({
  initialRecipes = [],
  initialCategories = [],
  facets: initialFacets,
}: {
  initialRecipes?: ApiRecipe[];
  initialCategories?: { name: string; count: number; type: "category" | "foodCategory" }[];
  initialTotal?: number;
  facets?: CatalogFacets;
}) {
  const facets = useMemo(() => initialFacets || getCatalogFacetStats(RECIPES), [initialFacets]);

  const categoryStats = useMemo(
    () =>
      initialCategories.length > 0
        ? initialCategories
        : facets.categories.map((c) => ({ name: c.name, count: c.count, type: "category" as const })),
    [initialCategories, facets]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCuisine, setSelectedCuisine] = useState<string>("all");
  const [selectedDietary, setSelectedDietary] = useState<string | null>(null);
  const [maxTime, setMaxTime] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"featured" | "quickest" | "protein" | "az">("featured");
  const [page, setPage] = useState(1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);
  const reduced = useSafeReducedMotion();

  // Hydrate initial filters from URL query string
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("search");
    const c = params.get("category") || params.get("foodCategory");
    const cu = params.get("cuisine");
    if (s) setSearchQuery(s);
    if (c) setSelectedCategory(c);
    if (cu) setSelectedCuisine(cu);
  }, []);

  // Client-side instant filtering & sorting over the single-source-of-truth catalog
  const filteredRecipes = useMemo(() => {
    let list = [...RECIPES];

    if (searchQuery.trim()) {
      const term = normalizeIngredient(searchQuery);
      list = list.filter(
        (r) =>
          normalizeIngredient(r.title_en).includes(term) ||
          normalizeIngredient(r.cuisine).includes(term) ||
          normalizeIngredient(r.category).includes(term) ||
          r.tags.some((tag) => normalizeIngredient(tag).includes(term)) ||
          r.ingredients.some((ing) => normalizeIngredient(ing.name_en).includes(term))
      );
    }

    if (selectedCategory) {
      const term = selectedCategory.toLowerCase();
      list = list.filter(
        (r) =>
          r.category.toLowerCase() === term ||
          (r.foodCategory || "").toLowerCase() === term
      );
    }

    if (selectedCuisine && selectedCuisine !== "all") {
      list = list.filter((r) => r.cuisine.toLowerCase() === selectedCuisine.toLowerCase());
    }

    if (selectedDietary) {
      list = list.filter((r) =>
        selectedDietary === "High Protein"
          ? r.macros.protein >= 22 || r.tags.includes(selectedDietary)
          : r.tags.includes(selectedDietary)
      );
    }

    if (maxTime !== null) {
      list = list.filter((r) => (r.prep_time || 0) + (r.cook_time || 0) <= maxTime);
    }

    if (sortBy === "quickest") {
      list.sort(
        (a, b) => (a.prep_time || 0) + (a.cook_time || 0) - ((b.prep_time || 0) + (b.cook_time || 0))
      );
    } else if (sortBy === "protein") {
      list.sort((a, b) => b.macros.protein - a.macros.protein);
    } else if (sortBy === "az") {
      list.sort((a, b) => a.title_en.localeCompare(b.title_en));
    } else {
      list.sort((a, b) => a.id - b.id);
    }

    return list;
  }, [searchQuery, selectedCategory, selectedCuisine, selectedDietary, maxTime, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pageRecipes = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    const slice = filteredRecipes.slice(start, start + PAGE_SIZE);
    if (
      slice.length === 0 &&
      !searchQuery &&
      !selectedCategory &&
      selectedCuisine === "all" &&
      !selectedDietary &&
      maxTime === null &&
      initialRecipes.length > 0
    ) {
      return initialRecipes;
    }
    return slice;
  }, [
    filteredRecipes,
    safePage,
    searchQuery,
    selectedCategory,
    selectedCuisine,
    selectedDietary,
    maxTime,
    initialRecipes,
  ]);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    const el = document.getElementById("catalog-grid-top");
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedCuisine("all");
    setSelectedDietary(null);
    setMaxTime(null);
    setSortBy("featured");
    setPage(1);
    window.history.replaceState({}, "", "/recipes");
  };

  const hasActiveFilter = Boolean(
    searchQuery.trim() ||
      selectedCategory ||
      selectedCuisine !== "all" ||
      selectedDietary ||
      maxTime !== null
  );

  // Compute visible page number buttons
  const pageNumbers = useMemo(() => {
    const nums: (number | "dots")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) nums.push(i);
    } else {
      nums.push(1);
      if (safePage > 3) nums.push("dots");
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) nums.push(i);
      if (safePage < totalPages - 2) nums.push("dots");
      nums.push(totalPages);
    }
    return nums;
  }, [safePage, totalPages]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={(q) => {
          setSearchQuery(q);
          setPage(1);
        }}
        showSuggestions={showSuggestions}
        setShowSuggestions={setShowSuggestions}
        handleSearchEnter={() => {
          const el = document.getElementById("catalog-grid-top");
          if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        }}
        onOpenAIChef={() => setIsAIChefOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {/* Editorial Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--color-border)]">
          <div className="max-w-[64ch] space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-terracotta-text)]">
              <BookOpen size={14} weight="duotone" />
              <span className="tabular-nums">
                {`${facets.total} verified recipes`}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[var(--color-ink)]">
              {"All Recipes"}
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed">
              {"Filter by category, cuisine, dietary goal, or prep time. Every dish includes verified photography, exact measurements, and step timers."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAIChefOpen(true)}
            className="btn-b4 min-h-[44px] px-5 py-2.5 text-sm self-start md:self-auto shrink-0"
          >
            <Sparkle size={16} weight="duotone" />
            <span>{"AI Chef Studio"}</span>
          </button>
        </header>

        {/* Filter Shelf */}
        <section className="space-y-4">
          {/* Category tabs with exact catalog counts */}
          <CategoryFilters
            categoryStats={categoryStats}
            totalCount={facets.total}
            selectedCategory={selectedCategory}
            setSelectedCategory={(cat) => {
              setSelectedCategory(cat);
              setPage(1);
            }}
            showChipCounts
            clearFilters={hasActiveFilter ? clearFilters : undefined}
          />

          {/* Compact Search, Cuisine, Dietary, Time & Sort Bar */}
          <div className="p-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
              {/* Inline catalog search */}
              <div className="lg:col-span-5 relative flex items-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full px-3.5 py-1.5 focus-within:border-[var(--color-terracotta)]">
                <MagnifyingGlass size={15} className="text-[var(--color-ink-muted)] mr-2 shrink-0" />
                <label htmlFor="catalog-search-input" className="sr-only">
                  {"Search catalog"}
                </label>
                <input
                  id="catalog-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder={"Search dishes or ingredients..."}
                  className="w-full min-h-[44px] lg:min-h-[34px] bg-transparent outline-none text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label={"Clear search"}
                    onClick={() => {
                      setSearchQuery("");
                      setPage(1);
                    }}
                    className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] active:scale-[0.97] transition-[transform,opacity] duration-150"
                  >
                    <X size={13} weight="bold" />
                  </button>
                )}
              </div>

              {/* Cuisine select */}
              <div className="lg:col-span-3">
                <label htmlFor="catalog-cuisine-select" className="sr-only">
                  {"Cuisine"}
                </label>
                <select
                  id="catalog-cuisine-select"
                  value={selectedCuisine}
                  onChange={(e) => {
                    setSelectedCuisine(e.target.value);
                    setPage(1);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-xs sm:text-sm font-medium text-[var(--color-ink)]"
                >
                  <option value="all">
                    {`All cuisines (${facets.cuisines.length})`}
                  </option>
                  {facets.cuisines.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} ({c.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Prep time select */}
              <div className="lg:col-span-2">
                <label htmlFor="catalog-time-select" className="sr-only">
                  {"Total time"}
                </label>
                <select
                  id="catalog-time-select"
                  value={maxTime === null ? "any" : String(maxTime)}
                  onChange={(e) => {
                    setMaxTime(e.target.value === "any" ? null : Number(e.target.value));
                    setPage(1);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-xs sm:text-sm font-medium text-[var(--color-ink)]"
                >
                  {facets.prepTimes.map((pt) => (
                    <option key={pt.id} value={pt.id}>
                      {`${pt.label_en} (${pt.count})`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort select */}
              <div className="lg:col-span-2">
                <label htmlFor="catalog-sort-select" className="sr-only">
                  {"Sort recipes"}
                </label>
                <select
                  id="catalog-sort-select"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as typeof sortBy);
                    setPage(1);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-xs sm:text-sm font-medium text-[var(--color-ink)]"
                >
                  <option value="featured">{"Sort: Featured"}</option>
                  <option value="quickest">{"Sort: Quickest"}</option>
                  <option value="protein">{"Sort: High Protein"}</option>
                  <option value="az">{"Sort: A–Z"}</option>
                </select>
              </div>
            </div>

            {/* Dietary pills with exact real counts */}
            <div className="flex items-center flex-wrap gap-1.5 pt-2 border-t border-[var(--color-border)]">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ink-muted)] mr-1">
                {"Tags:"}
              </span>
              {facets.dietary.map((d) => {
                const active = selectedDietary === d.name;
                return (
                  <button
                    key={d.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedDietary(active ? null : d.name);
                      setPage(1);
                    }}
                    className={`relative before:absolute before:-inset-x-1 before:-inset-y-1.5 lg:before:hidden inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-full text-xs font-medium border active:scale-[0.97] transition-[transform,opacity] duration-150 ${
                      active
                        ? "bg-[var(--color-coriander-soft)] border-[var(--color-coriander)] text-[var(--color-coriander-text)] font-semibold"
                        : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink-soft)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <span>{d.name}</span>
                    <span
                      className={`font-mono text-[10px] font-semibold tabular-nums ${
                        active ? "text-[var(--color-coriander-text)]" : "text-[var(--color-ink-muted)]"
                      }`}
                    >
                      {d.count}
                    </span>
                  </button>
                );
              })}

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-auto inline-flex items-center gap-1 min-h-[44px] lg:min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta-soft)] active:scale-[0.97] transition-[transform,opacity] duration-150"
                >
                  <ArrowCounterClockwise size={13} weight="bold" />
                  <span>{"Reset all"}</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Results Meta & Grid */}
        <section id="catalog-grid-top" className="scroll-mt-24 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono text-[var(--color-ink-muted)] tabular-nums">
            <span>
              {`${filteredRecipes.length} recipes matching`}
            </span>
            {totalPages > 1 && (
              <span>
                {`Page ${safePage} of ${totalPages}`}
              </span>
            )}
          </div>

          <RecipesGrid
            recipes={pageRecipes}
            loading={false}
            searchQuery={searchQuery}
            onResetFilters={hasActiveFilter ? clearFilters : undefined}
            onOpenAIChef={() => setIsAIChefOpen(true)}
          />

          {/* Numbered Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label={"Recipe pagination"}
              className="pt-8 flex flex-wrap items-center justify-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                aria-label={"Previous page"}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] disabled:opacity-35 active:scale-[0.97] transition-[transform,opacity] duration-150"
              >
                <CaretLeft size={16} weight="bold" />
              </button>

              {pageNumbers.map((item, idx) =>
                item === "dots" ? (
                  <span
                    key={`dots-${idx}`}
                    className="min-w-[28px] text-center text-xs text-[var(--color-ink-muted)]"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    aria-current={item === safePage ? "page" : undefined}
                    className={`min-w-[44px] min-h-[44px] px-2 rounded-full font-mono text-xs font-semibold tabular-nums border active:scale-[0.97] transition-[transform,opacity] duration-150 ${
                      item === safePage
                        ? "bg-[var(--color-terracotta)] border-[var(--color-terracotta)] text-white"
                        : "bg-[var(--color-card)] border-[var(--color-border)] text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                aria-label={"Next page"}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] disabled:opacity-35 active:scale-[0.97] transition-[transform,opacity] duration-150"
              >
                <CaretRight size={16} weight="bold" />
              </button>
            </nav>
          )}
        </section>
      </main>

      <Footer />

      <AIChefModal isOpen={isAIChefOpen} onClose={() => setIsAIChefOpen(false)} />
    </div>
  );
}
