"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { GeneratedRecipe } from "@/lib/aiChefEngine";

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
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);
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

  // Loading status messages
  const loadingMessages = [
    t("Analyzing ingredient flavor affinities...", "উপকরণগুলোর স্বাদের সামঞ্জস্য বিশ্লেষণ করা হচ্ছে..."),
    t("Balancing macronutrients & calories...", "ম্যাক্রোনিউট্রিয়েন্ট ও ক্যালোরির হিসাব করা হচ্ছে..."),
    t("Crafting step-by-step culinary method...", "ধাপে ধাপে রান্নার পদ্ধতি রচনা করা হচ্ছে..."),
    t("Finalizing chef notes & pro tips...", "শেফের স্পেশাল টিপস যুক্ত করা হচ্ছে..."),
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loading, loadingMessages.length]);

  // Countdown timer effect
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
          servings: 2 * servingsMultiplier,
        }),
      });

      const data = await res.json();
      if (data.recipe) {
        setRecipe(data.recipe);
      }
    } catch (err) {
      console.error("AI Generation error:", err);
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

  const handleCopyList = () => {
    if (!recipe) return;
    const text = `${recipe.title[locale] || recipe.title_en}\n\n${t("Ingredients", "উপকরণসমূহ")}:\n${recipe.ingredients
      .map(
        (i) =>
          `• ${Math.round(i.quantity * servingsMultiplier * 10) / 10} ${
            i.unit[locale] || i.unit.en
          } ${i.name[locale] || i.name.en}`
      )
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
      // ignore
    }
  };

  if (!isOpen) return null;

  const dietOptions = [
    { id: "High Protein", label: t("High Protein", "হাই প্রোটিন"), icon: "💪" },
    { id: "Quick < 20m", label: t("Quick < 20m", "ঝটপট < ২০মি"), icon: "⚡" },
    { id: "Deshi Comfort", label: t("Deshi Comfort", "দেশি কমফোর্ট"), icon: "🇧🇩" },
    { id: "Budget Friendly", label: t("Budget Friendly", "বাজেট ফ্রেন্ডলি"), icon: "💰" },
    { id: "Low Carb", label: t("Low Carb / Keto", "লো কার্ব / কিটো"), icon: "🥑" },
    { id: "Vegetarian", label: t("Vegetarian", "নিরামিষ"), icon: "🌱" },
  ];

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-900/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="relative p-5 sm:p-6 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all active:scale-90"
            aria-label="Close"
          >
            <X size={18} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <Sparkles className="w-6 h-6 text-yellow-200 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                  {t("AI Chef Studio", "এআই শেফ স্টুডিও")}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-yellow-400 text-slate-900 shadow-sm">
                  PRO
                </span>
              </div>
              <p className="text-xs sm:text-sm text-red-100 font-medium mt-0.5">
                {t(
                  "Tell the AI Chef what you have in your kitchen — get an instant customized recipe & nutrition macros.",
                  "আপনার কিচেনে থাকা উপাদান দিন — সাথে সাথে পাবেন কাস্টম রেসিপি ও পুষ্টির হিসাব।"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Pantry Input Section */}
          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-red-600" />
                <span>{t("Selected Pantry Ingredients", "আপনার নির্বাচিত উপকরণসমূহ")}</span>
                <span className="text-slate-400 text-xs">({ingredients.length})</span>
              </label>
              <div className="text-[11px] text-slate-500 font-medium">
                {t("Click an ingredient to remove, or type to add", "মুছতে ক্লিক করুন, নতুন যোগ করতে লিখুন")}
              </div>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-2 min-h-[38px]">
              {ingredients.map((ing, idx) => (
                <motion.span
                  key={idx}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => removeIngredient(idx)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold shadow-sm hover:border-red-400 hover:bg-red-50 hover:text-red-700 cursor-pointer transition-all group"
                >
                  <span>{ing}</span>
                  <X className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600" />
                </motion.span>
              ))}

              {/* Add custom input */}
              <div className="inline-flex items-center bg-white border border-dashed border-slate-300 rounded-xl px-2.5 py-1 focus-within:border-red-500">
                <input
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
                  className="text-xs sm:text-sm outline-none bg-transparent w-28 sm:w-36 text-slate-700 placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => addIngredient(newIngredient)}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Dietary Preference Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {t("Dietary & Culinary Goal", "খাবারের ধরন ও গোল")}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {dietOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDiet(opt.id)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 text-center border ${
                      diet === opt.id
                        ? "bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20"
                        : "bg-white text-slate-600 border-slate-200 hover:border-red-200 hover:bg-red-50/50"
                    }`}
                  >
                    <span className="text-base">{opt.icon}</span>
                    <span className="truncate w-full">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || ingredients.length === 0}
              className="w-full py-3.5 sm:py-4 px-6 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-red-600/25 hover:shadow-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-2.5 active:scale-[0.99]"
            >
              <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
              <span>
                {loading
                  ? loadingMessages[loadingMessageIndex]
                  : t("✨ Generate Custom AI Recipe", "✨ কাস্টম এআই রেসিপি তৈরি করুন")}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Render Result Card */}
          {recipe && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden"
            >
              {/* Recipe Top Banner */}
              <div className="p-5 sm:p-7 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-600 text-white shadow-sm">
                      {recipe.cuisine}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-200">
                      {recipe.diet}
                    </span>
                  </div>

                  {/* Servings Multiplier */}
                  <div className="flex items-center bg-white/10 rounded-xl p-1 text-xs">
                    <span className="px-2 text-slate-300 font-medium">
                      {t("Servings", "পরিমাণ")}:
                    </span>
                    {[1, 2, 4].map((scale) => (
                      <button
                        key={scale}
                        onClick={() => setServingsMultiplier(scale)}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                          servingsMultiplier === scale
                            ? "bg-red-600 text-white shadow"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {scale}x
                      </button>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2 font-bangla">
                  {locale === "bn" ? recipe.title.bn || recipe.title_bn : recipe.title.en || recipe.title_en}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed font-bangla">
                  {locale === "bn" ? recipe.tagline.bn : recipe.tagline.en}
                </p>

                {/* Key Stats Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-orange-400" />
                    <div>
                      <div className="text-slate-400 uppercase tracking-wider text-[10px]">
                        {t("Total Time", "মোট সময়")}
                      </div>
                      <div className="font-bold text-white">
                        {locale === "bn"
                          ? toBengaliNumber(recipe.totalTime) + " মিনিট"
                          : `${recipe.totalTime} mins`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-blue-400" />
                    <div>
                      <div className="text-slate-400 uppercase tracking-wider text-[10px]">
                        {t("Serves", "পরিবেশন")}
                      </div>
                      <div className="font-bold text-white">
                        {locale === "bn"
                          ? toBengaliNumber(recipe.servings * servingsMultiplier) + " জন"
                          : `${recipe.servings * servingsMultiplier} persons`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Flame className="w-4 h-4 text-red-400" />
                    <div>
                      <div className="text-slate-400 uppercase tracking-wider text-[10px]">
                        {t("Spice Level", "ঝাল")}
                      </div>
                      <div className="font-bold text-white font-bangla">
                        {locale === "bn" ? recipe.spiceLevel.bn : recipe.spiceLevel.en}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Scale className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-slate-400 uppercase tracking-wider text-[10px]">
                        {t("Difficulty", "কঠিনতা")}
                      </div>
                      <div className="font-bold text-white">
                        {recipe.difficulty}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nutrition Macro Bar */}
              <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200/80">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-500" />
                    {t("Nutritional Macros (Per Serving)", "প্রতি পরিবেশনে পুষ্টিমান")}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {locale === "bn"
                      ? toBengaliNumber(recipe.macros.calories) + " কিলোক্যালরি"
                      : `${recipe.macros.calories} kcal`}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
                  <div className="bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 shadow-xs">
                    <div className="text-[10px] text-slate-400 uppercase font-black">
                      {t("Calories", "ক্যালোরি")}
                    </div>
                    <div className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                      {locale === "bn" ? toBengaliNumber(recipe.macros.calories) : recipe.macros.calories}
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-orange-500 h-full w-[80%]" />
                    </div>
                  </div>

                  <div className="bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 shadow-xs">
                    <div className="text-[10px] text-slate-400 uppercase font-black">
                      {t("Protein", "প্রোটিন")}
                    </div>
                    <div className="text-base sm:text-lg font-black text-red-600 mt-0.5">
                      {locale === "bn" ? toBengaliNumber(recipe.macros.protein) + " গ্রাম" : `${recipe.macros.protein}g`}
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-red-500 h-full w-[90%]" />
                    </div>
                  </div>

                  <div className="bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 shadow-xs">
                    <div className="text-[10px] text-slate-400 uppercase font-black">
                      {t("Carbs", "কার্বস")}
                    </div>
                    <div className="text-base sm:text-lg font-black text-blue-600 mt-0.5">
                      {locale === "bn" ? toBengaliNumber(recipe.macros.carbs) + " গ্রাম" : `${recipe.macros.carbs}g`}
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-full w-[60%]" />
                    </div>
                  </div>

                  <div className="bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 shadow-xs">
                    <div className="text-[10px] text-slate-400 uppercase font-black">
                      {t("Fats", "ফ্যাট")}
                    </div>
                    <div className="text-base sm:text-lg font-black text-amber-600 mt-0.5">
                      {locale === "bn" ? toBengaliNumber(recipe.macros.fats) + " গ্রাম" : `${recipe.macros.fats}g`}
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-amber-500 h-full w-[50%]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Ingredients & Steps Layout */}
              <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Ingredients Left Column */}
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <ChefHat className="w-4 h-4 text-red-600" />
                    <span>{t("Ingredients Required", "প্রয়োজনীয় উপকরণ")}</span>
                  </h4>
                  <ul className="divide-y divide-slate-100 border border-slate-200/80 rounded-2xl overflow-hidden bg-slate-50/50">
                    {recipe.ingredients.map((ing, i) => {
                      const scaledQty =
                        Math.round(ing.quantity * servingsMultiplier * 10) / 10;
                      return (
                        <li
                          key={i}
                          className="px-4 py-3 flex items-center justify-between text-xs sm:text-sm font-medium font-bangla hover:bg-white transition-colors"
                        >
                          <span className="text-slate-800 font-semibold">
                            {locale === "bn" ? ing.name.bn : ing.name.en}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-red-600 text-xs shrink-0 shadow-2xs">
                            {locale === "bn"
                              ? `${toBengaliNumber(scaledQty)} ${ing.unit.bn}`
                              : `${scaledQty} ${ing.unit.en}`}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Smart Substitutions Box */}
                  {recipe.substitutions.length > 0 && (
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-2 font-bangla">
                      <div className="font-extrabold text-amber-900 flex items-center gap-1.5 uppercase tracking-wide">
                        <span>💡</span>
                        <span>{t("Smart Substitutions", "বিকল্প উপকরণ")}</span>
                      </div>
                      {recipe.substitutions.map((sub, sIdx) => (
                        <div key={sIdx} className="text-amber-800 leading-relaxed">
                          <span className="font-bold underline">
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
                    <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{t("Interactive Cooking Steps", "রান্নার পদ্ধতি ও টাইমার")}</span>
                    </h4>
                    <span className="text-xs text-slate-400 font-bold">
                      {Object.values(checkedSteps).filter(Boolean).length} / {recipe.steps.length}{" "}
                      {t("done", "সম্পন্ন")}
                    </span>
                  </div>

                  <div className="space-y-3 font-bangla">
                    {recipe.steps.map((st) => {
                      const isChecked = !!checkedSteps[st.step_number];
                      const hasTimer = typeof st.timerMinutes === "number" && st.timerMinutes > 0;
                      const timerSeconds = activeTimers[st.step_number] ?? (st.timerMinutes || 0) * 60;
                      const isRunning = !!timerRunning[st.step_number];

                      return (
                        <div
                          key={st.step_number}
                          className={`p-4 rounded-2xl border transition-all ${
                            isChecked
                              ? "bg-emerald-50/40 border-emerald-200 opacity-80"
                              : "bg-white border-slate-200/80 shadow-xs hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setCheckedSteps((prev) => ({
                                  ...prev,
                                  [st.step_number]: !prev[st.step_number],
                                }))
                              }
                              className={`w-6 h-6 rounded-lg mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                                isChecked
                                  ? "bg-emerald-600 text-white"
                                  : "border-2 border-slate-300 hover:border-red-500 text-transparent"
                              }`}
                            >
                              <Check size={14} strokeWidth={3} />
                            </button>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                                  {t("Step", "ধাপ")}{" "}
                                  {locale === "bn"
                                    ? toBengaliNumber(st.step_number)
                                    : st.step_number}
                                </span>
                              </div>

                              <p
                                className={`text-xs sm:text-sm font-medium leading-relaxed ${
                                  isChecked
                                    ? "line-through text-slate-500"
                                    : "text-slate-800"
                                }`}
                              >
                                {locale === "bn"
                                  ? st.instruction.bn
                                  : st.instruction.en}
                              </p>

                              {/* Built-in Countdown Timer Widget */}
                              {hasTimer && (
                                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-900 text-xs font-bold shadow-2xs">
                                  <Clock className="w-3.5 h-3.5 text-orange-600" />
                                  <span>
                                    {timerSeconds > 0
                                      ? formatTimer(timerSeconds)
                                      : t("Done! 🔔", "সময় শেষ! 🔔")}
                                  </span>

                                  {activeTimers[st.step_number] === undefined ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        startTimer(st.step_number, st.timerMinutes!)
                                      }
                                      className="ml-2 px-2 py-0.5 rounded-md bg-orange-600 text-white text-[11px] font-bold hover:bg-orange-700 active:scale-95 transition-all"
                                    >
                                      {t("Start Timer", "টাইমার শুরু")}
                                    </button>
                                  ) : (
                                    <div className="flex items-center gap-1 ml-2">
                                      <button
                                        type="button"
                                        onClick={() => toggleTimer(st.step_number)}
                                        className="p-1 rounded-md bg-orange-200 hover:bg-orange-300 text-orange-800"
                                      >
                                        {isRunning ? <Pause size={12} /> : <Play size={12} />}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          resetTimer(st.step_number, st.timerMinutes!)
                                        }
                                        className="p-1 rounded-md bg-orange-200 hover:bg-orange-300 text-orange-800"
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
              <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyList}
                    className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check size={16} className="text-emerald-600" />
                        <span className="text-emerald-700">{t("Copied!", "কপি হয়েছে!")}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span>{t("Copy Grocery List", "বাজারের তালিকা কপি করুন")}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleSaveToCatalog}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all active:scale-95 ${
                      saved
                        ? "bg-emerald-600 text-white"
                        : "bg-white border border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <Bookmark size={16} />
                    <span>
                      {saved
                        ? t("Saved to My Recipes!", "সংরক্ষণ করা হয়েছে!")
                        : t("Save Recipe", "সংরক্ষণ করুন")}
                    </span>
                  </button>
                </div>

                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs sm:text-sm hover:bg-slate-800 transition-all"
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
