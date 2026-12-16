"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  X,
  ChefHat,
  Flame,
  Clock,
  Users,
  CheckCircle2,
  Copy,
  Check,
  Play,
  Pause,
  RotateCcw,
  Scale,
  ArrowRight,
  Bookmark,
  Plus,
  Dumbbell,
  Zap,
  Utensils,
  Wallet,
  Leaf,
  Sprout,
  Lightbulb,
  Bell,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { GeneratedRecipe } from "@/lib/aiChefEngine";
import { scaleIngredientQuantity } from "@/lib/quantity";

interface AIChefModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIngredients?: string[];
  onRecipeSaved?: (recipe: GeneratedRecipe) => void;
}

export default function AIChefModal({
  isOpen,
  onClose,
  initialIngredients = [],
  onRecipeSaved,
}: AIChefModalProps) {
  const { locale, t } = useLanguage();
  const [ingredients, setIngredients] = useState<string[]>(initialIngredients);
  const [newIngredient, setNewIngredient] = useState("");
  const [diet, setDiet] = useState("High Protein");
  const [targetServings, setTargetServings] = useState<number>(2);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);
  const [engineUsed, setEngineUsed] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  // Active timers per step: stepNumber -> remaining seconds
  const [activeTimers, setActiveTimers] = useState<Record<number, number>>({});
  const [timerRunning, setTimerRunning] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (initialIngredients.length > 0) {
      setIngredients(initialIngredients);
    }
  }, [initialIngredients]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const loadingMessages = [
    t("Analyzing ingredient flavor affinities...", "উপকরণগুলোর স্বাদের সামঞ্জস্য বিশ্লেষণ করা হচ্ছে..."),
    t("Balancing macronutrients per serving...", "প্রতি পরিবেশনে পুষ্টিমান ও ক্যালোরি হিসাব করা হচ্ছে..."),
    t("Crafting step-by-step culinary method...", "ধাপে ধাপে রান্নার পদ্ধতি রচনা করা হচ্ছে..."),
    t("Finalizing chef notes & pro tips...", "শেফের স্পেশাল টিপস যুক্ত করা হচ্ছে..."),
  ];

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [loading, loadingMessages.length]);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setActiveTimers((prev) => {
        const next = { ...prev };
        let updated = false;
        Object.keys(next).forEach((key) => {
          const stepNum = Number(key);
          if (timerRunning[stepNum] && next[stepNum] > 0) {
            next[stepNum] -= 1;
            updated = true;
          }
        });
        return updated ? next : prev;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [timerRunning]);

  const addIngredient = (val: string) => {
    const trimmed = val.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients((prev) => [...prev, trimmed]);
      setNewIngredient("");
    }
  };

  const removeIngredient = (idx: number) => {
    setIngredients((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleGenerate = async () => {
    if (ingredients.length === 0) return;
    setLoading(true);
    setError(null);
    setCheckedSteps({});
    setActiveTimers({});
    setTimerRunning({});
    setSaved(false);

    try {
      const res = await fetch("/api/generate-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients,
          diet,
          language: locale,
          servings: targetServings,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.recipe) {
        throw new Error(
          data?.error ||
            t(
              "Could not generate a recipe right now. Please try again.",
              "এই মুহূর্তে রেসিপি তৈরি করা যায়নি। আবার চেষ্টা করুন।"
            )
        );
      }
      setRecipe(data.recipe);
      setEngineUsed(data.engine || null);
      if (data.recipe.servings) {
        setTargetServings(data.recipe.servings);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t("Network error while generating recipe.", "রেসিপি তৈরিতে নেটওয়ার্ক ত্রুটি হয়েছে।")
      );
    } finally {
      setLoading(false);
    }
  };

  const startTimer = (stepNum: number, minutes: number) => {
    setActiveTimers((prev) => ({
      ...prev,
      [stepNum]: prev[stepNum] ?? minutes * 60,
    }));
    setTimerRunning((prev) => ({
      ...prev,
      [stepNum]: true,
    }));
  };

  const toggleTimer = (stepNum: number) => {
    setTimerRunning((prev) => ({
      ...prev,
      [stepNum]: !prev[stepNum],
    }));
  };

  const resetTimer = (stepNum: number, originalMinutes: number) => {
    setTimerRunning((prev) => ({ ...prev, [stepNum]: false }));
    setActiveTimers((prev) => ({ ...prev, [stepNum]: originalMinutes * 60 }));
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const baseServings = recipe?.servings || 2;
  const scaleRatio = targetServings / baseServings;

  const handleCopyList = () => {
    if (!recipe) return;
    const text = `${recipe.title[locale] || recipe.title_en} (${targetServings} ${t("servings", "জন")})\n\n${t(
      "Ingredients",
      "উপকরণসমূহ"
    )}:\n${recipe.ingredients
      .map((i) => {
        const unitLabel = locale === "bn" ? i.unit.bn : i.unit.en;
        const qtyStr = scaleIngredientQuantity(i.quantity, scaleRatio, i.unit.en || unitLabel, locale);
        return `• ${qtyStr} ${unitLabel} ${i.name[locale] || i.name.en}`;
      })
      .join("\n")}\n\n${t("Steps", "রান্নার ধাপসমূহ")}:\n${recipe.steps
      .map((s) => `${s.step_number}. ${s.instruction[locale] || s.instruction.en}`)
      .join("\n")}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveToCatalog = () => {
    if (!recipe) return;
    try {
      const existingStr = localStorage.getItem("wtc_saved_ai_recipes") || "[]";
      const existing: GeneratedRecipe[] = JSON.parse(existingStr);
      const updated = [recipe, ...existing.filter((r) => r.id !== recipe.id)];
      localStorage.setItem("wtc_saved_ai_recipes", JSON.stringify(updated));
      setSaved(true);
      window.dispatchEvent(new CustomEvent("wtc_ai_recipe_saved", { detail: recipe }));
      if (onRecipeSaved) onRecipeSaved(recipe);
    } catch {
      // Ignore storage failures in private browsing
    }
  };

  if (!isOpen) return null;

  const dietOptions = [
    { id: "High Protein", label: t("High Protein", "হাই প্রোটিন"), Icon: Dumbbell },
    { id: "Quick < 20m", label: t("Quick < 20m", "ঝটপট < ২০মি"), Icon: Zap },
    { id: "Deshi Comfort", label: t("Deshi Comfort", "দেশি কমফোর্ট"), Icon: Utensils },
    { id: "Budget Friendly", label: t("Budget Friendly", "বাজেট ফ্রেন্ডলি"), Icon: Wallet },
    { id: "Low Carb", label: t("Low Carb / Keto", "লো কার্ব / কিটো"), Icon: Leaf },
    { id: "Vegetarian", label: t("Vegetarian", "নিরামিষ"), Icon: Sprout },
  ];

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-stone-950/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-chef-dialog-title"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="relative p-5 sm:p-6 bg-stone-900 text-white border-b border-stone-800 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-stone-200 transition-colors active:scale-95"
            aria-label={t("Close AI Chef Studio", "এআই শেফ স্টুডিও বন্ধ করুন")}
          >
            <X size={18} />
          </button>
          <div className="flex items-center gap-3 pr-12">
            <div className="w-11 h-11 rounded-lg bg-orange-700/20 border border-orange-600/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h2 id="ai-chef-dialog-title" className="text-xl sm:text-2xl font-bold tracking-tight">
                {t("AI Chef Studio", "এআই শেফ স্টুডিও")}
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 mt-0.5 max-w-[65ch]">
                {t(
                  "Tell the kitchen engine what you have on hand — get a practical, scaled recipe with per-serving nutrition.",
                  "আপনার কিচেনে থাকা উপাদান দিন — সাথে সাথে পাবেন সঠিক মাপের কাস্টম রেসিপি ও পুষ্টির হিসাব।"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-stone-50/50">
          {/* Pantry Input Section */}
          <div className="bg-white rounded-lg p-4 sm:p-5 border border-stone-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-semibold text-stone-900 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-orange-700" />
                <span>{t("Selected Pantry Ingredients", "আপনার নির্বাচিত উপকরণসমূহ")}</span>
                <span className="text-stone-600 text-xs font-mono tabular-nums">({ingredients.length})</span>
              </div>
              <div className="text-xs text-stone-600">
                {t("Click an ingredient to remove, or type to add", "মুছতে ক্লিক করুন, নতুন যোগ করতে লিখুন")}
              </div>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-2 min-h-[38px]">
              {ingredients.map((ing, idx) => (
                <button
                  key={`${ing}-${idx}`}
                  type="button"
                  onClick={() => removeIngredient(idx)}
                  aria-label={t(`Remove ${ing}`, `${ing} সরান`)}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-md bg-stone-50 border border-stone-200 text-stone-800 text-xs sm:text-sm font-medium hover:border-orange-400 hover:bg-orange-50 hover:text-orange-800 transition-colors active:scale-95 group"
                >
                  <span>{ing}</span>
                  <X className="w-3.5 h-3.5 text-stone-500 group-hover:text-orange-700" />
                </button>
              ))}

              {/* Add custom input */}
              <div className="inline-flex items-center bg-white border border-dashed border-stone-300 rounded-md px-2.5 py-1 focus-within:border-orange-700">
                <label htmlFor="ai-chef-add-ingredient" className="sr-only">
                  {t("Add ingredient", "উপকরণ যোগ করুন")}
                </label>
                <input
                  id="ai-chef-add-ingredient"
                  type="text"
                  placeholder={t("+ Add ingredient...", "+ উপকরণ লিখুন...")}
                  value={newIngredient}
                  onChange={(e) => setNewIngredient(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addIngredient(newIngredient);
                    }
                  }}
                  className="text-xs sm:text-sm outline-none bg-transparent w-32 sm:w-40 text-stone-800 placeholder-stone-500"
                />
                <button
                  type="button"
                  onClick={() => addIngredient(newIngredient)}
                  aria-label={t("Add ingredient", "উপকরণ যোগ করুন")}
                  className="p-1.5 text-stone-600 hover:text-orange-700 rounded transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Dietary Preference & Servings */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-700">
                  {t("Dietary & culinary goal", "খাবারের ধরন ও গোল")}
                </span>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-stone-600 font-medium">{t("Servings:", "পরিবেশন:")}</span>
                  {[2, 4, 6].map((srv) => (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => setTargetServings(srv)}
                      className={`min-h-[32px] px-2.5 py-1 rounded-md font-semibold tabular-nums transition-colors border ${
                        targetServings === srv
                          ? "bg-stone-900 text-white border-stone-900"
                          : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                      }`}
                    >
                      {locale === "bn" ? toBengaliNumber(srv) : srv}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {dietOptions.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={diet === id}
                    onClick={() => setDiet(id)}
                    className={`min-h-[48px] px-2.5 py-2 rounded-md text-xs font-semibold transition-colors flex flex-col items-center justify-center gap-1 text-center border active:scale-[0.98] ${
                      diet === id
                        ? "bg-orange-700 text-white border-orange-700"
                        : "bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="truncate w-full">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading || ingredients.length === 0}
              className="w-full min-h-[48px] py-3 px-6 rounded-lg bg-orange-700 hover:bg-orange-800 text-white font-semibold text-sm sm:text-base transition-colors disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2.5 active:scale-[0.99]"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {loading
                  ? loadingMessages[loadingMessageIndex]
                  : t("Generate Custom Recipe", "কাস্টম রেসিপি তৈরি করুন")}
              </span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Error State with Retry */}
          {error && (
            <div
              role="alert"
              className="p-4 rounded-lg bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 text-sm text-red-900">
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading || ingredients.length === 0}
                className="min-h-[40px] px-4 py-2 rounded-md bg-red-700 hover:bg-red-800 text-white text-xs font-semibold shrink-0 transition-colors"
              >
                {t("Retry", "আবার চেষ্টা করুন")}
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {loading && !recipe && (
            <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4 animate-pulse">
              <div className="h-6 w-2/3 bg-stone-200 rounded" />
              <div className="h-4 w-full bg-stone-100 rounded" />
              <div className="grid grid-cols-4 gap-3 pt-2">
                <div className="h-14 bg-stone-100 rounded-md" />
                <div className="h-14 bg-stone-100 rounded-md" />
                <div className="h-14 bg-stone-100 rounded-md" />
                <div className="h-14 bg-stone-100 rounded-md" />
              </div>
            </div>
          )}

          {/* Render Result Card */}
          {recipe && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden"
            >
              {/* Recipe Top Banner */}
              <div className="p-5 sm:p-7 bg-stone-900 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-orange-700 text-white">
                      {recipe.cuisine}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-stone-800 text-stone-200 border border-stone-700">
                      {recipe.diet}
                    </span>
                    {engineUsed && (
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-stone-800 text-stone-300 border border-stone-700">
                        {engineUsed === "gemini"
                          ? "Gemini AI"
                          : t("Culinary Engine", "শেফ ইঞ্জিন")}
                      </span>
                    )}
                  </div>

                  {/* Single-Scaling Servings Selector */}
                  <div className="flex items-center bg-stone-800 rounded-md p-1 text-xs border border-stone-700">
                    <span className="px-2 text-stone-300 font-medium">
                      {t("Scale:", "পরিমাণ:")}
                    </span>
                    {[1, 2, 4].map((mult) => {
                      const nextServings = baseServings * mult;
                      const isActive = targetServings === nextServings;
                      return (
                        <button
                          key={mult}
                          type="button"
                          onClick={() => setTargetServings(nextServings)}
                          className={`min-h-[32px] px-2.5 py-1 rounded font-semibold tabular-nums transition-colors ${
                            isActive
                              ? "bg-orange-700 text-white"
                              : "text-stone-300 hover:text-white"
                          }`}
                        >
                          {mult}x
                        </button>
                      );
                    })}
                  </div>
                </div>

                <h3
                  className={`text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 ${
                    locale === "bn" ? "font-bangla" : ""
                  }`}
                >
                  {locale === "bn" ? recipe.title.bn || recipe.title_bn : recipe.title.en || recipe.title_en}
                </h3>
                <p
                  className={`text-sm sm:text-base text-stone-300 leading-relaxed max-w-[65ch] ${
                    locale === "bn" ? "font-bangla" : ""
                  }`}
                >
                  {locale === "bn" ? recipe.tagline.bn : recipe.tagline.en}
                </p>

                {/* Key Stats Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-stone-800 text-xs">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                    <div>
                      <div className="text-stone-300 text-xs">{t("Total Time", "মোট সময়")}</div>
                      <div className="font-semibold text-white tabular-nums">
                        {locale === "bn"
                          ? toBengaliNumber(recipe.totalTime) + " মিনিট"
                          : `${recipe.totalTime} mins`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-stone-300 shrink-0" />
                    <div>
                      <div className="text-stone-300 text-xs">{t("Serves", "পরিবেশন")}</div>
                      <div className="font-semibold text-white tabular-nums">
                        {locale === "bn"
                          ? toBengaliNumber(targetServings) + " জন"
                          : `${targetServings} servings`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Flame className="w-4 h-4 text-orange-400 shrink-0" />
                    <div>
                      <div className="text-stone-300 text-xs">{t("Spice Level", "ঝাল")}</div>
                      <div className={`font-semibold text-white ${locale === "bn" ? "font-bangla" : ""}`}>
                        {locale === "bn" ? recipe.spiceLevel.bn : recipe.spiceLevel.en}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Scale className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <div className="text-stone-300 text-xs">{t("Difficulty", "কঠিনতা")}</div>
                      <div className="font-semibold text-white">{recipe.difficulty}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nutrition Macro Bar (Strictly Per Serving) */}
              <div className="p-5 sm:p-6 bg-stone-50 border-b border-stone-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-stone-800 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-700" />
                    {t("Nutritional Macros (per serving)", "পুষ্টিমান (প্রতি পরিবেশন)")}
                  </span>
                  <span className="text-xs font-medium text-stone-600 tabular-nums">
                    {locale === "bn"
                      ? `${toBengaliNumber(recipe.macros.calories)} কিলোক্যালরি / পরিবেশন`
                      : `${recipe.macros.calories} kcal / serving`}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="text-xs text-stone-600 font-medium">
                      {t("Calories", "ক্যালোরি")}
                    </div>
                    <div className="text-base sm:text-lg font-bold text-stone-900 mt-0.5 tabular-nums">
                      {locale === "bn" ? toBengaliNumber(recipe.macros.calories) : recipe.macros.calories}
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="text-xs text-stone-600 font-medium">
                      {t("Protein", "প্রোটিন")}
                    </div>
                    <div className="text-base sm:text-lg font-bold text-orange-700 mt-0.5 tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.macros.protein) + " গ্রাম"
                        : `${recipe.macros.protein}g`}
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="text-xs text-stone-600 font-medium">
                      {t("Carbs", "কার্বস")}
                    </div>
                    <div className="text-base sm:text-lg font-bold text-stone-900 mt-0.5 tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.macros.carbs) + " গ্রাম"
                        : `${recipe.macros.carbs}g`}
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="text-xs text-stone-600 font-medium">
                      {t("Fats", "ফ্যাট")}
                    </div>
                    <div className="text-base sm:text-lg font-bold text-stone-900 mt-0.5 tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.macros.fats) + " গ্রাম"
                        : `${recipe.macros.fats}g`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ingredients & Steps Layout */}
              <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Ingredients Left Column */}
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                    <ChefHat className="w-4 h-4 text-orange-700" />
                    <span>{t("Ingredients Required", "প্রয়োজনীয় উপকরণ")}</span>
                  </h4>
                  <ul className="divide-y divide-stone-200 border border-stone-200 rounded-lg overflow-hidden bg-stone-50/50">
                    {recipe.ingredients.map((ing, i) => {
                      const unitLabel = locale === "bn" ? ing.unit.bn : ing.unit.en;
                      const scaledQty = scaleIngredientQuantity(
                        ing.quantity,
                        scaleRatio,
                        ing.unit.en || unitLabel,
                        locale
                      );
                      return (
                        <li
                          key={i}
                          className={`px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-medium hover:bg-white transition-colors ${
                            locale === "bn" ? "font-bangla" : ""
                          }`}
                        >
                          <span className="text-stone-800 font-semibold">
                            {locale === "bn" ? ing.name.bn : ing.name.en}
                          </span>
                          <span className="px-2.5 py-1 rounded-md bg-white border border-stone-200 font-semibold text-orange-700 text-xs shrink-0 tabular-nums">
                            {scaledQty} {unitLabel}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Smart Substitutions Box */}
                  {recipe.substitutions.length > 0 && (
                    <div
                      className={`p-4 rounded-lg bg-amber-50/70 border border-amber-200 text-xs space-y-2 ${
                        locale === "bn" ? "font-bangla" : ""
                      }`}
                    >
                      <div className="font-semibold text-amber-900 flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>{t("Smart Substitutions", "বিকল্প উপকরণ")}</span>
                      </div>
                      {recipe.substitutions.map((sub, sIdx) => (
                        <div key={sIdx} className="text-amber-900 leading-relaxed">
                          <span className="font-semibold">
                            {locale === "bn" ? sub.ingredient.bn : sub.ingredient.en}:
                          </span>{" "}
                          {locale === "bn"
                            ? `${sub.substitute.bn} ব্যবহার করতে পারেন (${sub.reason.bn})`
                            : `Use ${sub.substitute.en} instead (${sub.reason.en})`}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Steps Right Column with Interactive Timers */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-lime-700" />
                      <span>{t("Interactive Cooking Steps", "রান্নার পদ্ধতি ও টাইমার")}</span>
                    </h4>
                    <span className="text-xs text-stone-600 font-semibold tabular-nums">
                      {Object.values(checkedSteps).filter(Boolean).length} / {recipe.steps.length}{" "}
                      {t("done", "সম্পন্ন")}
                    </span>
                  </div>

                  <div className={`space-y-3 ${locale === "bn" ? "font-bangla" : ""}`}>
                    {recipe.steps.map((st) => {
                      const isChecked = !!checkedSteps[st.step_number];
                      const hasTimer = typeof st.timerMinutes === "number" && st.timerMinutes > 0;
                      const timerSeconds = activeTimers[st.step_number] ?? (st.timerMinutes || 0) * 60;
                      const isRunning = !!timerRunning[st.step_number];

                      return (
                        <div
                          key={st.step_number}
                          className={`p-4 rounded-lg border transition-colors ${
                            isChecked
                              ? "bg-lime-50/50 border-lime-200 opacity-85"
                              : "bg-white border-stone-200 hover:border-stone-300"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              aria-label={t(`Mark step ${st.step_number} done`, `ধাপ ${st.step_number} সম্পন্ন`)}
                              aria-pressed={isChecked}
                              onClick={() =>
                                setCheckedSteps((prev) => ({
                                  ...prev,
                                  [st.step_number]: !prev[st.step_number],
                                }))
                              }
                              className={`w-7 h-7 rounded-md mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                                isChecked
                                  ? "bg-lime-700 text-white"
                                  : "border-2 border-stone-300 hover:border-orange-700 text-transparent"
                              }`}
                            >
                              <Check size={14} strokeWidth={3} />
                            </button>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-xs font-semibold text-stone-600 tabular-nums">
                                  {t("Step", "ধাপ")}{" "}
                                  {locale === "bn"
                                    ? toBengaliNumber(st.step_number)
                                    : st.step_number}
                                </span>
                              </div>

                              <p
                                className={`text-sm leading-relaxed max-w-[65ch] ${
                                  isChecked
                                    ? "line-through text-stone-500"
                                    : "text-stone-800"
                                }`}
                              >
                                {locale === "bn"
                                  ? st.instruction.bn
                                  : st.instruction.en}
                              </p>

                              {/* Built-in Countdown Timer Widget */}
                              {hasTimer && (
                                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-900 text-xs font-semibold">
                                  <Clock className="w-3.5 h-3.5 text-orange-700 shrink-0" />
                                  <span className="tabular-nums flex items-center gap-1">
                                    {timerSeconds > 0 ? (
                                      formatTimer(timerSeconds)
                                    ) : (
                                      <>
                                        <Bell className="w-3.5 h-3.5 text-orange-700" />
                                        <span>{t("Done!", "সময় শেষ!")}</span>
                                      </>
                                    )}
                                  </span>

                                  {activeTimers[st.step_number] === undefined ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        startTimer(st.step_number, st.timerMinutes!)
                                      }
                                      className="ml-2 px-2.5 py-1 rounded bg-orange-700 text-white text-xs font-semibold hover:bg-orange-800 active:scale-95 transition-colors"
                                    >
                                      {t("Start Timer", "টাইমার শুরু")}
                                    </button>
                                  ) : (
                                    <div className="flex items-center gap-1 ml-2">
                                      <button
                                        type="button"
                                        aria-label={isRunning ? t("Pause timer", "বিরতি") : t("Resume timer", "চালু")}
                                        onClick={() => toggleTimer(st.step_number)}
                                        className="p-1.5 rounded bg-orange-200 hover:bg-orange-300 text-orange-900 transition-colors"
                                      >
                                        {isRunning ? <Pause size={12} /> : <Play size={12} />}
                                      </button>
                                      <button
                                        type="button"
                                        aria-label={t("Reset timer", "রিসেট")}
                                        onClick={() =>
                                          resetTimer(st.step_number, st.timerMinutes!)
                                        }
                                        className="p-1.5 rounded bg-orange-200 hover:bg-orange-300 text-orange-900 transition-colors"
                                      >
                                        <RotateCcw size={12} />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons Bar */}
              <div className="p-4 sm:p-6 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleCopyList}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-white border border-stone-200 hover:border-stone-300 text-stone-800 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check size={16} className="text-lime-700" />
                        <span className="text-lime-800">{t("Copied!", "কপি হয়েছে!")}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span>{t("Copy Grocery List", "বাজারের তালিকা কপি করুন")}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveToCatalog}
                    className={`min-h-[44px] px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors active:scale-95 ${
                      saved
                        ? "bg-lime-700 text-white"
                        : "bg-white border border-stone-200 hover:border-stone-300 text-stone-800"
                    }`}
                  >
                    <Bookmark size={16} />
                    <span>
                      {saved
                        ? t("Saved to My Recipes!", "সংরক্ষণ করা হয়েছে!")
                        : t("Save Recipe", "সংরক্ষণ করুন")}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-6 py-2 rounded-lg bg-stone-900 text-white font-semibold text-xs sm:text-sm hover:bg-stone-800 transition-colors active:scale-95"
                >
                  {t("Done", "সম্পন্ন")}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
