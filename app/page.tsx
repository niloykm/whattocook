"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkle,
  MagnifyingGlass,
  SlidersHorizontal,
  ArrowCounterClockwise,
  CookingPot,
  ArrowRight,
  X,
} from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PantryFilter from "@/components/PantryFilter";
import ModeSwitcher from "@/components/ModeSwitcher";
import RecipeCard from "@/components/RecipeCard";
import RecipeImage from "@/components/RecipeImage";
import RecipeModal from "@/components/RecipeModal";
import AIChefModal from "@/components/AIChefModal";
import {
  RECIPES,
  HERO_FEAST_IMAGE,
  filterAndRankRecipes,
} from "@/data/recipes";
import { Recipe, DecisionMode } from "@/types/culinary";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import { BACKDROP_VARIANTS, SHEET_BOTTOM_VARIANTS, EASE } from "@/lib/motion";

const INITIAL_BATCH = 18;
const LOAD_STEP = 18;

export default function HomePage() {
  const { locale, t } = useLanguage();

  const [currentMode, setCurrentMode] = useState<DecisionMode>("pantry-match");
  const [selectedPantry, setSelectedPantry] = useState<string[]>([]);
  const [isClientLoaded, setIsClientLoaded] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [heroSearch, setHeroSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [activeModalRecipe, setActiveModalRecipe] = useState<Recipe | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const bdCount = useMemo(
    () => RECIPES.filter((r) => ["Bangladeshi", "Indian"].includes(r.cuisine)).length,
    []
  );

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!isMobileFilterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileFilterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileFilterOpen]);

  // Persist selected pantry in localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wtc_selected_pantry");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setSelectedPantry(parsed);
      }
    } catch {}
    setIsClientLoaded(true);
  }, []);

  useEffect(() => {
    if (!isClientLoaded) return;
    try {
      localStorage.setItem("wtc_selected_pantry", JSON.stringify(selectedPantry));
    } catch {}
  }, [selectedPantry, isClientLoaded]);

  // Reset pagination batch when filters change
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [currentMode, searchQuery, selectedPantry]);

  const handleTogglePantryItem = (item: string) => {
    const trimmed = item.trim();
    if (!trimmed) return;
    setSelectedPantry((prev) => {
      const exists = prev.some((p) => p.toLowerCase() === trimmed.toLowerCase());
      return exists
        ? prev.filter((p) => p.toLowerCase() !== trimmed.toLowerCase())
        : [...prev, trimmed];
    });
  };

  const handleClearPantry = () => setSelectedPantry([]);

  const filteredScoredRecipes = useMemo(
    () =>
      filterAndRankRecipes(RECIPES, {
        mode: currentMode,
        searchQuery,
        selectedPantry,
      }),
    [currentMode, searchQuery, selectedPantry]
  );

  const visibleRecipes = useMemo(
    () => filteredScoredRecipes.slice(0, visibleCount),
    [filteredScoredRecipes, visibleCount]
  );

  const handleCookThis = (recipe: Recipe) => {
    setActiveModalRecipe(recipe);
    setIsRecipeModalOpen(true);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(heroSearch.trim());
    const el = document.getElementById("recipes-grid");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const sectionHeading =
    currentMode === "pantry-match"
      ? selectedPantry.length > 0
        ? t("Best Pantry Matches", "আপনার উপকরণের সেরা ম্যাচ")
        : t("Curated Kitchen Picks", "বাছাইকৃত রান্নাঘরের রেসিপি")
      : currentMode === "quick-20"
      ? t("Ready in Under 20 Minutes", "২০ মিনিটের দ্রুত রান্না")
      : currentMode === "one-pot"
      ? t("One-Pot & Minimal Cleanup", "এক পাত্রে সহজ রান্না")
      : currentMode === "comfort-desi"
      ? t("Bangladeshi & South Asian Classics", "বাঙালি ও দেশীয় ক্লাসিক")
      : t("High-Protein Fuel Meals", "উচ্চ প্রোটিন পুষ্টিকর খাবার");

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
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

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-8 sm:space-y-10">
        {/* H1 — Asymmetric Editorial Split Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left editorial column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-terracotta-text)]">
              <CookingPot size={15} weight="duotone" aria-hidden="true" />
              <span>{t("Modern Spice & Cast-Iron Kitchen", "প্যান্ট্রি-ফার্স্ট আধুনিক রান্নাবই")}</span>
            </div>

            <h1
              className="font-display font-semibold text-[var(--color-ink)] leading-[1.06] tracking-[-0.025em]"
              style={{ fontSize: "clamp(2rem, 4.1vw, 3.35rem)" }}
            >
              {t(
                "Cook something remarkable with what is already on your counter.",
                "রান্নাঘরে থাকা উপকরণ দিয়েই তৈরি করুন অসাধারণ খাবার।"
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed max-w-[54ch]">
              {t(
                "Tap the ingredients you have on hand to rank authentic Bangladeshi classics and global dishes with exact match percentages, serving scalers, and step timers.",
                "হাতে থাকা উপকরণ বাছাই করুন — সাথে সাথে মিলের শতাংশ, পরিমাণ স্কেলার ও টাইমারসহ খাঁটি বাঙালি এবং বিশ্বমানের রেসিপি পান।"
              )}
            </p>

            {/* Quick Pantry Search / Jump Bar */}
            <form
              onSubmit={handleHeroSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-xl"
            >
              <div className="relative flex-1 flex items-center bg-[var(--color-card)] border border-[var(--color-border)] rounded-full px-4 py-1.5 focus-within:border-[var(--color-terracotta)] transition-colors">
                <MagnifyingGlass
                  size={17}
                  className="text-[var(--color-ink-muted)] mr-2.5 shrink-0"
                  aria-hidden="true"
                />
                <label htmlFor="hero-pantry-search" className="sr-only">
                  {t("Search dish, cuisine, or ingredient", "খাবার, কুইজিন বা উপকরণ খুঁজুন")}
                </label>
                <input
                  id="hero-pantry-search"
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={t("Try ilish, biryani, pasta, egg...", "খুঁজুন: ইলিশ, বিরিয়ানি, পাস্তা, ডিম...")}
                  className="w-full min-h-[38px] bg-transparent outline-none text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
                />
              </div>
              <button
                type="submit"
                className="btn-b4 min-h-[48px] px-6 py-2.5 text-sm shrink-0"
              >
                <span>{t("Find Recipes", "রেসিপি খুঁজুন")}</span>
                <ArrowRight size={15} weight="bold" />
              </button>
            </form>

            {/* Clean Monospace Kitchen Facts */}
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 pt-1 text-xs font-mono text-[var(--color-ink-muted)] tabular-nums">
              <span>
                <strong className="text-[var(--color-ink)] font-semibold">
                  {locale === "bn" ? toBengaliNumber(RECIPES.length) : RECIPES.length}
                </strong>{" "}
                {t("verified recipes", "যাচাইকৃত রেসিপি")}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>
                <strong className="text-[var(--color-ink)] font-semibold">
                  {locale === "bn" ? toBengaliNumber(bdCount) : bdCount}
                </strong>{" "}
                {t("Desi classics", "দেশীয় ক্লাসিক")}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <Link
                href="/recipes"
                className="text-[var(--color-terracotta-text)] font-semibold hover:underline inline-flex items-center gap-1"
              >
                <span>{t("Browse catalog", "পুরো ক্যাটালগ")}</span>
                <ArrowRight size={12} weight="bold" />
              </Link>
            </div>
          </motion.div>

          {/* Right culinary photograph (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.34, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-subtle)] shadow-sm">
              <RecipeImage
                src={HERO_FEAST_IMAGE}
                alt={t(
                  "Overhead table spread of spiced curries, biryani, and flatbread",
                  "মসলাদার কারি, বিরিয়ানি ও পরোটার সমৃদ্ধ টেবিল সাজানো"
                )}
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </section>

        {/* Frictionless Decision Mode Switcher */}
        <section aria-label={t("Quick discovery modes", "দ্রুত বাছাই মোড")}>
          <ModeSwitcher currentMode={currentMode} onSelectMode={setCurrentMode} />
        </section>

        {/* Mobile Pantry Filter Bar */}
        <div className="lg:hidden flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[var(--color-coriander)] shrink-0" />
            <span className="text-xs font-semibold text-[var(--color-ink)] truncate tabular-nums">
              {selectedPantry.length > 0
                ? locale === "bn"
                  ? `${toBengaliNumber(selectedPantry.length)}টি উপকরণ নির্বাচিত`
                  : `${selectedPantry.length} pantry item${selectedPantry.length > 1 ? "s" : ""} selected`
                : t("Filter by your pantry", "উপকরণ অনুযায়ী ফিল্টার")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="btn-b4 min-h-[44px] px-4 py-2 text-xs shrink-0"
          >
            <SlidersHorizontal size={15} weight="bold" />
            <span>{t("Pantry", "উপকরণ")}</span>
          </button>
        </div>

        {/* M7 Split Workstation: Sticky Left Pantry Shelf + Right Recipe Stream */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Sticky Pantry Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
            <PantryFilter
              selectedPantry={selectedPantry}
              onToggleIngredient={handleTogglePantryItem}
              onClearPantry={handleClearPantry}
              matchCount={filteredScoredRecipes.length}
            />

            {/* Warm AI Chef Studio Card */}
            <div className="p-5 rounded-2xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                <Sparkle
                  size={17}
                  weight="duotone"
                  className="text-[var(--color-terracotta-text)]"
                />
                <span>{t("AI Chef Studio", "এআই শেফ স্টুডিও")}</span>
              </div>
              <p className="text-xs text-[var(--color-ink-soft)] leading-relaxed">
                {t(
                  "Have an unusual mix of leftovers? Generate a tailored recipe with bilingual steps, timers, and per-serving macros.",
                  "অন্য কোনো উপকরণ আছে? দ্বিভাষিক ধাপ, টাইমার ও পুষ্টিমানসহ তাৎক্ষণিক কাস্টম রেসিপি বানান।"
                )}
              </p>
              <button
                type="button"
                onClick={() => setIsAIChefOpen(true)}
                className="btn-b4-ghost w-full min-h-[42px] px-4 py-2 text-xs"
              >
                <span>{t("Open AI Chef Studio", "এআই শেফ খুলুন")}</span>
                <ArrowRight size={13} weight="bold" />
              </button>
            </div>
          </aside>

          {/* Right Recipe Stream */}
          <section id="recipes-grid" className="lg:col-span-8 space-y-5 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[var(--color-border)]">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--color-ink)]">
                  {sectionHeading}
                </h2>
                <p className="text-xs font-mono text-[var(--color-ink-muted)] mt-1 tabular-nums">
                  {selectedPantry.length > 0
                    ? locale === "bn"
                      ? `উপকরণ মিল অনুযায়ী সাজানো · ${toBengaliNumber(filteredScoredRecipes.length)}টি রেসিপি`
                      : `Ranked by match percentage · ${filteredScoredRecipes.length} recipes`
                    : locale === "bn"
                    ? `মোট ${toBengaliNumber(filteredScoredRecipes.length)}টি রেসিপি থেকে ${toBengaliNumber(visibleRecipes.length)}টি দেখানো হচ্ছে`
                    : `Showing ${visibleRecipes.length} of ${filteredScoredRecipes.length} recipes`}
                </p>
              </div>

              {(selectedPantry.length > 0 || searchQuery || currentMode !== "pantry-match") && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPantry([]);
                    setSearchQuery("");
                    setHeroSearch("");
                    setCurrentMode("pantry-match");
                  }}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-full text-xs font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border)] transition-colors"
                >
                  <ArrowCounterClockwise size={13} weight="bold" />
                  <span>{t("Reset filters", "ফিল্টার মুছুন")}</span>
                </button>
              )}
            </div>

            {filteredScoredRecipes.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {visibleRecipes.map((item, idx) => (
                    <RecipeCard
                      key={item.recipe.id}
                      recipe={item.recipe}
                      matchPercent={item.matchPercent}
                      matchedCount={item.matchedCount}
                      totalIngredients={item.totalIngredients}
                      missingIngredients={item.missingIngredients}
                      onCookThis={handleCookThis}
                      priority={idx < 3}
                    />
                  ))}
                </div>

                {/* Pagination / Browse All */}
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  {visibleCount < filteredScoredRecipes.length && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + LOAD_STEP)}
                      className="btn-b4-ghost min-h-[44px] px-6 py-2.5 text-sm"
                    >
                      <span>
                        {locale === "bn"
                          ? `আরও দেখুন (${toBengaliNumber(filteredScoredRecipes.length - visibleCount)}টি বাকি)`
                          : `Show More (${filteredScoredRecipes.length - visibleCount} remaining)`}
                      </span>
                    </button>
                  )}
                  <Link
                    href="/recipes"
                    className="btn-b4 min-h-[44px] px-6 py-2.5 text-sm"
                  >
                    <span>
                      {locale === "bn"
                        ? `সব ${toBengaliNumber(RECIPES.length)}টি রেসিপি দেখুন`
                        : `Explore All ${RECIPES.length} Recipes`}
                    </span>
                    <ArrowRight size={15} weight="bold" />
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center py-16 px-6 bg-[var(--color-card)] border border-dashed border-[var(--color-border-strong)] rounded-2xl">
                <CookingPot
                  size={36}
                  weight="duotone"
                  className="mx-auto text-[var(--color-ink-muted)] mb-3"
                />
                <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                  {t("No exact match found", "হুবহু কোনো রেসিপি পাওয়া যায়নি")}
                </h3>
                <p className="text-sm text-[var(--color-ink-soft)] max-w-sm mx-auto mt-1.5 mb-6 leading-relaxed">
                  {t(
                    "Remove one filter or let AI Chef craft a custom recipe from your pantry items.",
                    "একটি ফিল্টার কমিয়ে দেখুন অথবা এআই শেফ দিয়ে কাস্টম রেসিপি বানান।"
                  )}
                </p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      handleClearPantry();
                      setSearchQuery("");
                      setHeroSearch("");
                    }}
                    className="btn-b4-ghost min-h-[44px] px-5 py-2 text-sm"
                  >
                    {t("Clear Filters", "ফিল্টার মুছুন")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAIChefOpen(true)}
                    className="btn-b4 min-h-[44px] px-5 py-2 text-sm"
                  >
                    <Sparkle size={15} weight="duotone" />
                    <span>{t("Open AI Chef", "এআই শেফ খুলুন")}</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Mobile Slide-Up Pantry Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            variants={BACKDROP_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[160] bg-[#14110F]/65 backdrop-blur-xs flex flex-col justify-end lg:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsMobileFilterOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t("Select kitchen ingredients", "রান্নাঘরের উপকরণ বাছাই করুন")}
              variants={SHEET_BOTTOM_VARIANTS}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-[var(--color-surface)] rounded-t-3xl border-t border-[var(--color-border)] max-h-[86vh] overflow-y-auto p-4 sm:p-5 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[var(--color-border)]">
                <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                  {t("Kitchen Pantry", "রান্নাঘরের উপকরণ")}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label={t("Close pantry filter", "ফিল্টার বন্ধ করুন")}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)]"
                >
                  <X size={18} weight="bold" />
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
                className="btn-b4 w-full min-h-[48px] px-5 py-3 text-sm tabular-nums"
              >
                <span>{t("Show Recipes", "রেসিপি দেখুন")}</span>
                <span>
                  ({locale === "bn"
                    ? toBengaliNumber(filteredScoredRecipes.length)
                    : filteredScoredRecipes.length})
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      <RecipeModal
        recipe={activeModalRecipe}
        isOpen={isRecipeModalOpen}
        onClose={() => setIsRecipeModalOpen(false)}
      />

      <AIChefModal
        isOpen={isAIChefOpen}
        onClose={() => setIsAIChefOpen(false)}
        initialIngredients={
          selectedPantry.length > 0 ? selectedPantry : ["Egg", "Chicken", "Onion"]
        }
        onRecipeSaved={() => setIsAIChefOpen(false)}
      />
    </div>
  );
}
