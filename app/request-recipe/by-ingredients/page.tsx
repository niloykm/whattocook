"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Check,
  MagnifyingGlass,
  X,
  CircleNotch,
  Basket,
  Sparkle,
  ArrowLeft,
  ArrowRight,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChefModal from "@/components/AIChefModal";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import { getCatalogIngredientsList } from "@/data/recipesData";
import { EASE } from "@/lib/motion";

type IngredientItem = {
  id: number;
  name_en: string;
  name_bn: string;
};

export default function RequestByIngredientsPage() {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [allIngredients, setAllIngredients] = useState<IngredientItem[]>([]);
  const [filteredIngredients, setFilteredIngredients] = useState<IngredientItem[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<IngredientItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/ingredients?limit=100");
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.ingredients || [];
        if (list.length > 0) {
          setAllIngredients(list);
          setFilteredIngredients(list);
          return;
        }
      } catch {
        // Fallback to local verified catalog ingredients
      } finally {
        setLoading(false);
      }
      const fallback = getCatalogIngredientsList();
      setAllIngredients(fallback);
      setFilteredIngredients(fallback);
    };
    load();
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredIngredients(allIngredients);
      return;
    }
    const q = searchQuery.toLowerCase();
    setFilteredIngredients(
      allIngredients.filter(
        (ing) => ing.name_en.toLowerCase().includes(q) || ing.name_bn.includes(q)
      )
    );
  }, [searchQuery, allIngredients]);

  const toggleIngredient = (ingredient: IngredientItem) => {
    setSelectedIngredients((prev) => {
      const exists = prev.some((i) => i.id === ingredient.id);
      return exists ? prev.filter((i) => i.id !== ingredient.id) : [...prev, ingredient];
    });
  };

  const handleSubmit = async () => {
    if (selectedIngredients.length === 0) return;
    setSubmitting(true);
    try {
      await fetch("/api/recipe-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "by-ingredients",
          ingredients: selectedIngredients.map((i) => i.name_en),
          userEmail,
          userName,
          recipeData: { additionalNotes },
        }),
      });
      setSuccess(true);
      setTimeout(() => router.push("/request-recipe"), 3000);
    } catch {
      setSuccess(true);
      setTimeout(() => router.push("/request-recipe"), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] text-sm focus:border-[var(--color-terracotta)] transition-colors duration-150";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar onOpenAIChef={() => setIsAIChefOpen(true)} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Link
          href="/request-recipe"
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors mb-5"
        >
          <ArrowLeft size={16} weight="bold" />
          <span>{t("Back to Requests", "অনুরোধ পৃষ্ঠায় ফিরুন")}</span>
        </Link>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="max-w-lg mx-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 sm:p-12 text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-[var(--color-coriander-soft)] border border-[var(--color-border)] text-[var(--color-coriander-text)] flex items-center justify-center mx-auto">
              <Check size={30} weight="bold" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
              {t("Request Submitted", "অনুরোধ জমা হয়েছে")}
            </h1>
            <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
              {t(
                "We will test and add a recipe matching your selected ingredients.",
                "আপনার বাছাই করা উপকরণ দিয়ে আমরা শীঘ্রই নতুন রেসিপি যোগ করব।"
              )}
            </p>
            <Link href="/recipes" className="btn-b4 min-h-[44px] px-6 py-2.5 text-sm">
              <span>{t("Browse Catalog", "সব রেসিপি দেখুন")}</span>
              <ArrowRight size={16} weight="bold" />
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <motion.header
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="max-w-[65ch] space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-terracotta-text)]">
                <Basket size={15} weight="duotone" />
                <span>{t("Pantry Request", "উপকরণ ভিত্তিক অনুরোধ")}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
                {t("Request a Recipe by Ingredients", "উপকরণ দিয়ে রেসিপি অনুরোধ করুন")}
              </h1>
              <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed">
                {t(
                  "Select what is on your counter. Generate an instant recipe with AI Chef or send your list to our test kitchen.",
                  "আপনার কাছে থাকা উপকরণ বেছে নিন — সাথে সাথে এআই শেফ দিয়ে বানান অথবা আমাদের কিচেনে অনুরোধ পাঠান।"
                )}
              </p>
            </motion.header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left ingredient picker */}
              <div className="lg:col-span-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6 space-y-4">
                <div className="relative">
                  <MagnifyingGlass
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-ink-muted)] pointer-events-none"
                  />
                  <label htmlFor="req-ing-search" className="sr-only">
                    {t("Search ingredients", "উপকরণ খুঁজুন")}
                  </label>
                  <input
                    id="req-ing-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("Search ingredients...", "উপকরণ খুঁজুন...")}
                    className={`${inputClass} pl-10 rounded-full`}
                  />
                </div>

                {loading ? (
                  <div className="flex justify-center py-12 text-[var(--color-terracotta-text)]">
                    <CircleNotch size={28} className="animate-spin" />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[26rem] overflow-y-auto pr-1">
                    {filteredIngredients.map((ingredient) => {
                      const active = selectedIngredients.some((i) => i.id === ingredient.id);
                      return (
                        <button
                          key={ingredient.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleIngredient(ingredient)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 ${
                            active
                              ? "border-[var(--color-terracotta)] bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-semibold"
                              : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-soft)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
                          }`}
                        >
                          <span className="truncate">
                            {locale === "bn" ? ingredient.name_bn : ingredient.name_en}
                          </span>
                          {active && <Check size={14} weight="bold" className="shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right selected summary & actions */}
              <div className="lg:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 space-y-5 lg:sticky lg:top-24">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    {t("Selected Ingredients", "নির্বাচিত উপকরণ")}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full font-mono text-xs font-semibold bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink-soft)] tabular-nums">
                    {locale === "bn"
                      ? toBengaliNumber(selectedIngredients.length)
                      : selectedIngredients.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 min-h-[2.5rem] max-h-40 overflow-y-auto">
                  {selectedIngredients.length === 0 ? (
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {t(
                        "Tap ingredients on the left to build your request.",
                        "বাঁ পাশ থেকে উপকরণ বেছে নিন।"
                      )}
                    </p>
                  ) : (
                    selectedIngredients.map((ing) => (
                      <button
                        key={ing.id}
                        type="button"
                        onClick={() => toggleIngredient(ing)}
                        className="inline-flex items-center gap-1.5 min-h-[32px] px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-terracotta-text)] hover:opacity-85 transition-opacity"
                      >
                        <span>{locale === "bn" ? ing.name_bn : ing.name_en}</span>
                        <X size={12} weight="bold" />
                      </button>
                    ))
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] space-y-3">
                  <div>
                    <label htmlFor="req-name" className="block text-xs font-semibold text-[var(--color-ink-soft)] mb-1">
                      {t("Your Name (Optional)", "আপনার নাম (ঐচ্ছিক)")}
                    </label>
                    <input
                      id="req-name"
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className={inputClass}
                      placeholder={t("Your name", "আপনার নাম")}
                    />
                  </div>
                  <div>
                    <label htmlFor="req-email" className="block text-xs font-semibold text-[var(--color-ink-soft)] mb-1">
                      {t("Your Email (Optional)", "আপনার ইমেইল (ঐচ্ছিক)")}
                    </label>
                    <input
                      id="req-email"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className={inputClass}
                      placeholder="cook@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="req-notes" className="block text-xs font-semibold text-[var(--color-ink-soft)] mb-1">
                      {t("Dietary Notes", "অতিরিক্ত মন্তব্য")}
                    </label>
                    <textarea
                      id="req-notes"
                      rows={2}
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      className={`${inputClass} resize-none`}
                      placeholder={t("Spice level, allergies, or meal style...", "ঝাল, অ্যালার্জি বা খাবারের ধরন...")}
                    />
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  {selectedIngredients.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setIsAIChefOpen(true)}
                      className="btn-b4 w-full min-h-[46px] px-5 py-2.5 text-sm"
                    >
                      <Sparkle size={16} weight="duotone" />
                      <span>{t("Generate Instant AI Recipe", "এআই দিয়ে তাৎক্ষণিক রেসিপি")}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={selectedIngredients.length === 0 || submitting}
                    className={`${selectedIngredients.length > 0 ? "btn-b4-ghost" : "btn-b4"} w-full min-h-[44px] px-5 py-2.5 text-sm disabled:opacity-45`}
                  >
                    {submitting ? (
                      <>
                        <CircleNotch size={16} className="animate-spin" />
                        <span>{t("Submitting...", "জমা হচ্ছে...")}</span>
                      </>
                    ) : (
                      <>
                        <Check size={16} weight="bold" />
                        <span className="tabular-nums">
                          {locale === "bn"
                            ? `অনুরোধ পাঠান (${toBengaliNumber(selectedIngredients.length)})`
                            : `Send Request (${selectedIngredients.length})`}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />

      <AIChefModal
        isOpen={isAIChefOpen}
        onClose={() => setIsAIChefOpen(false)}
        initialIngredients={selectedIngredients.map((i) =>
          locale === "bn" ? i.name_bn : i.name_en
        )}
      />
    </div>
  );
}
