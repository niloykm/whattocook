"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Users,
  ChefHat,
  Play,
  ArrowLeft,
  Eye,
  Printer,
  Flag,
  X,
  Heart,
  ShoppingCart,
  CheckCircle2,
  Copy,
  Check,
  Pause,
  RotateCcw,
  Scale,
  Flame,
  Bookmark,
  Share2,
  ChevronDown,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import ReportModal from "@/components/ReportModal";
import AlertModal from "@/components/AlertModal";
import { useActiveUser } from "@/hooks/useActiveUser";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";
import {
  toggleFavorite,
  getUserFavorites,
  toggleWishlistIngredient,
  getUserWishlist,
  startCooking,
} from "@/app/actions/user";
import { getAccessToken } from "@/lib/clientAuth";

type Props = {
  recipe: any;
  videoStats: any;
};

export default function RecipeDetailClient({ recipe, videoStats }: Props) {
  const { locale, setLocale, t } = useLanguage();
  const [videoMode, setVideoMode] = useState<"hidden" | "modal" | "pip">("hidden");
  const [showReport, setShowReport] = useState(false);
  const { user } = useActiveUser();

  // Servings Scaler (1x, 2x, 4x)
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(1);

  // Interactive Checklist: step number -> boolean
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  // Active kitchen countdown timers: step_number -> remaining seconds
  const [activeTimers, setActiveTimers] = useState<Record<number, number>>({});
  const [timerRunning, setTimerRunning] = useState<Record<number, boolean>>({});

  // Copy grocery list toast
  const [copiedGrocery, setCopiedGrocery] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
  const setButtonLoading = (key: string, isLoading: boolean) => {
    setLoadingStates((prev) => ({ ...prev, [key]: isLoading }));
  };

  const videoRef = useRef<HTMLIFrameElement | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [wishlistNames, setWishlistNames] = useState<string[]>([]);

  useEffect(() => {
    if (user) {
      getAccessToken().then((token) => {
        if (!token) return;
        getUserFavorites(token).then((favs) => {
          setIsFavorite(favs.includes(recipe.id));
        });
        getUserWishlist(token).then((list) => {
          setWishlistIds(
            list
              .filter((i) => i.ingredientId)
              .map((i) => i.ingredientId!) as number[]
          );
          setWishlistNames(list.map((i) => i.name_en));
        });
      });
    }
  }, [user, recipe.id]);

  // Interval for active timers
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

  const [alert, setAlert] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "info" | "success" | "error",
  });

  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;
  const description =
    recipe.blogContent?.intro_en ||
    (recipe.description && (locale === "bn" ? recipe.description.bn : recipe.description.en)) ||
    (locale === "bn"
      ? "একটি অত্যন্ত সুস্বাদু ও পুষ্টিকর রেসিপি যা সহজে তৈরি করা যায়।"
      : "A delicious, nutrient-dense recipe made with fresh ingredients.");

  const macros = recipe.macros || {
    calories: 420,
    protein: 28,
    carbs: 45,
    fats: 16,
  };

  const scaledServings = (recipe.servings || 4) * servingsMultiplier;

  // Timers handler
  const startStepTimer = (stepNum: number, minutes: number) => {
    setActiveTimers((prev) => ({
      ...prev,
      [stepNum]: prev[stepNum] ?? minutes * 60,
    }));
    setTimerRunning((prev) => ({
      ...prev,
      [stepNum]: true,
    }));
  };

  const toggleStepTimer = (stepNum: number) => {
    setTimerRunning((prev) => ({
      ...prev,
      [stepNum]: !prev[stepNum],
    }));
  };

  const resetStepTimer = (stepNum: number, originalMinutes: number) => {
    setTimerRunning((prev) => ({ ...prev, [stepNum]: false }));
    setActiveTimers((prev) => ({ ...prev, [stepNum]: originalMinutes * 60 }));
  };

  const formatTimerDisplay = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // 1-Click Copy Grocery List
  const handleCopyGroceryList = () => {
    if (!recipe.ingredients) return;
    const header = `${title} — ${t("Grocery Shopping List", "বাজারের ফর্দ")} (${scaledServings} ${t("servings", "জন")}):\n`;
    const items = recipe.ingredients
      .map((item: any) => {
        const rawQty = parseFloat(item.quantity) || 1;
        const scaled = Math.round(rawQty * servingsMultiplier * 10) / 10;
        const name = locale === "bn" ? item.ingredient.name_bn || item.ingredient.name_en : item.ingredient.name_en;
        const unit = locale === "bn" ? item.unit_bn || item.unit_en || "" : item.unit_en || "";
        return `• [ ] ${scaled} ${unit} ${name}`.trim();
      })
      .join("\n");

    navigator.clipboard.writeText(header + items);
    setCopiedGrocery(true);
    setTimeout(() => setCopiedGrocery(false), 2500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2000);
    }
  };

  async function handleToggleFavorite() {
    if (!user) {
      setAlert({
        isOpen: true,
        title: t("Sign in required", "সাইন ইন করুন"),
        message: t("Please login to save favorites", "পছন্দে যোগ করতে সাইন ইন করুন"),
        type: "info",
      });
      return;
    }
    setButtonLoading("favorite", true);
    try {
      const token = await getAccessToken();
      if (!token) {
        setAlert({
          isOpen: true,
          title: t("Sign in required", "সাইন ইন করুন"),
          message: t("Please login to save favorites", "পছন্দে যোগ করতে সাইন ইন করুন"),
          type: "info",
        });
        return;
      }
      const res = await toggleFavorite(token, recipe.id);
      if (res.success) {
        setIsFavorite(res.action === "added");
      }
    } finally {
      setButtonLoading("favorite", false);
    }
  }

  async function handleToggleWishlist(item: any) {
    if (!user) {
      setAlert({
        isOpen: true,
        title: t("Sign in required", "সাইন ইন করুন"),
        message: t("Please login to use wishlist", "উইশলিস্ট ব্যবহার করতে সাইন ইন করুন"),
        type: "info",
      });
      return;
    }
    const token = await getAccessToken();
    if (!token) {
      setAlert({
        isOpen: true,
        title: t("Sign in required", "সাইন ইন করুন"),
        message: t("Please login to use wishlist", "উইশলিস্ট ব্যবহার করতে সাইন ইন করুন"),
        type: "info",
      });
      return;
    }
    setButtonLoading(`wishlist-${item.ingredient.id}`, true);
    try {
      const res = await toggleWishlistIngredient({
        accessToken: token,
        ingredientId: item.ingredient.id,
        name_en: item.ingredient.name_en,
        name_bn: item.ingredient.name_bn,
      });

      if (res.success) {
        if (res.action === "added") {
          setWishlistIds((prev) => [...prev, item.ingredient.id]);
          setWishlistNames((prev) => [...prev, item.ingredient.name_en]);
        } else {
          setWishlistIds((prev) => prev.filter((id) => id !== item.ingredient.id));
          setWishlistNames((prev) => prev.filter((name) => name !== item.ingredient.name_en));
        }
      }
    } finally {
      setButtonLoading(`wishlist-${item.ingredient.id}`, false);
    }
  }

  async function handleStartCooking() {
    if (!user) {
      setAlert({
        isOpen: true,
        title: t("Sign in required", "সাইন ইন করুন"),
        message: t("Please login to track cooking progress", "রান্নার অগ্রগতি ট্র্যাক করতে সাইন ইন করুন"),
        type: "info",
      });
      return;
    }
    setButtonLoading("cooking", true);
    try {
      const token = await getAccessToken();
      if (!token) {
        setAlert({
          isOpen: true,
          title: t("Sign in required", "সাইন ইন করুন"),
          message: t("Please login to track cooking progress", "রান্নার অগ্রগতি ট্র্যাক করতে সাইন ইন করুন"),
          type: "info",
        });
        return;
      }
      const res = await startCooking(token, recipe.id);
      if (res) {
        window.dispatchEvent(new CustomEvent("refreshCookingProgress"));
        setAlert({
          isOpen: true,
          title: t("Cooking started", "রান্না শুরু হয়েছে"),
          message: t("Check the progress bubble at the bottom right.", "ডান নিচের বুদ্বুদে অগ্রগতি দেখুন।"),
          type: "success",
        });
      }
    } finally {
      setButtonLoading("cooking", false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20 font-bangla">
      {/* Toast Notifier */}
      <AnimatePresence>
        {(copiedGrocery || shareToast) && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[200] px-5 py-3 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-2xl flex items-center gap-2 border border-slate-700"
          >
            <Check size={16} className="text-emerald-400" />
            <span>
              {copiedGrocery
                ? t("Grocery list copied to clipboard!", "বাজারের তালিকা ক্লিপবোর্ডে কপি হয়েছে!")
                : t("Recipe link copied!", "রেসিপি লিংক কপি হয়েছে!")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Sub-Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold text-xs sm:text-sm transition-colors"
          >
            <ArrowLeft size={16} />
            <span>{t("Back to Recipes", "সব রেসিপিতে ফিরুন")}</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <LanguageToggle />

            {/* Favorite Button */}
            <button
              onClick={handleToggleFavorite}
              disabled={loadingStates["favorite"]}
              className={`p-2.5 rounded-xl border transition-all active:scale-95 ${
                isFavorite
                  ? "bg-red-50 border-red-200 text-red-600"
                  : "bg-white border-slate-200 text-slate-600 hover:text-red-600"
              }`}
              title={t("Save to favorites", "পছন্দে যোগ করুন")}
            >
              <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-all active:scale-95"
              title={t("Share recipe", "শেয়ার করুন")}
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Recipe Info Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {/* Hero Image & Overlay */}
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl border border-slate-200/70 group">
              <img
                src={recipe.image || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80"}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-red-600 text-white shadow-md">
                  {recipe.cuisine || "Special"}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/90 backdrop-blur-md text-slate-900 shadow-md">
                  {recipe.difficulty || "Easy"}
                </span>
              </div>

              {/* Bottom Details on Image */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight drop-shadow-md">
                  {title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 mt-1 drop-shadow font-normal">
                  {description}
                </p>
              </div>
            </div>

            {/* Quick Metrics & Servings Scaler Bar */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                    {t("Adjust Servings", "পরিমাণ স্কেল করুন")}:
                  </span>
                  <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl">
                    {[1, 2, 4].map((scale) => (
                      <button
                        key={scale}
                        onClick={() => setServingsMultiplier(scale)}
                        className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all ${
                          servingsMultiplier === scale
                            ? "bg-red-600 text-white shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {scale}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* 1-Click Copy Grocery List CTA */}
                <button
                  onClick={handleCopyGroceryList}
                  className="px-4 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all active:scale-95 shadow-2xs"
                >
                  {copiedGrocery ? (
                    <>
                      <Check size={16} className="text-emerald-600" />
                      <span className="text-emerald-700">{t("Copied!", "কপি হয়েছে!")}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>{t("Copy Grocery List", "বাজারের তালিকা কপি")}</span>
                    </>
                  )}
                </button>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      {t("Prep Time", "প্রস্তুতি")}
                    </div>
                    <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.prep_time || 15) + " মি."
                        : `${recipe.prep_time || 15} mins`}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600 shrink-0">
                    <ChefHat size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      {t("Cook Time", "রান্না")}
                    </div>
                    <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.cook_time || 20) + " মি."
                        : `${recipe.cook_time || 20} mins`}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <Users size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      {t("Serves", "পরিবেশন")}
                    </div>
                    <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                      {locale === "bn"
                        ? toBengaliNumber(scaledServings) + " জন"
                        : `${scaledServings} persons`}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <Scale size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      {t("Calories", "ক্যালোরি")}
                    </div>
                    <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                      {locale === "bn"
                        ? toBengaliNumber(macros.calories) + " kcal"
                        : `${macros.calories} kcal`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Nutritional Macro Progress Bars */}
              <div className="pt-2">
                <div className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                  <Flame size={14} className="text-orange-500" />
                  <span>{t("Macronutrient Breakdown", "ম্যাক্রো পুষ্টিমান")}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-red-50/70 border border-red-100 rounded-xl p-2.5">
                    <div className="text-[10px] font-black text-red-700 uppercase">
                      {t("Protein", "প্রোটিন")}
                    </div>
                    <div className="text-sm sm:text-base font-black text-red-900">
                      {locale === "bn" ? toBengaliNumber(macros.protein) + " গ্রাম" : `${macros.protein}g`}
                    </div>
                  </div>
                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-2.5">
                    <div className="text-[10px] font-black text-blue-700 uppercase">
                      {t("Carbs", "কার্বস")}
                    </div>
                    <div className="text-sm sm:text-base font-black text-blue-900">
                      {locale === "bn" ? toBengaliNumber(macros.carbs) + " গ্রাম" : `${macros.carbs}g`}
                    </div>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-100 rounded-xl p-2.5">
                    <div className="text-[10px] font-black text-amber-700 uppercase">
                      {t("Fats", "ফ্যাট")}
                    </div>
                    <div className="text-sm sm:text-base font-black text-amber-900">
                      {locale === "bn" ? toBengaliNumber(macros.fats) + " গ্রাম" : `${macros.fats}g`}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Preparation Steps with Interactive Checkboxes & Built-in Kitchen Timers */}
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                    <span>{t("Cooking Steps & Timers", "প্রস্তুত প্রণালী ও কিচেন টাইমার")}</span>
                  </h2>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                    {recipe.steps ? recipe.steps.length : 0} {t("Steps in total", "টি ধাপ")}
                  </p>
                </div>

                <span className="text-xs font-extrabold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                  {Object.values(checkedSteps).filter(Boolean).length} /{" "}
                  {recipe.steps ? recipe.steps.length : 0} {t("Done", "সম্পন্ন")}
                </span>
              </div>

              <div className="space-y-4">
                {recipe.steps &&
                  recipe.steps.map((st: any, idx: number) => {
                    const stepNum = st.step_number || idx + 1;
                    const isChecked = !!checkedSteps[stepNum];
                    const instruction =
                      locale === "bn"
                        ? st.instruction_bn || st.instruction?.bn || st.instruction_en || st.instruction?.en
                        : st.instruction_en || st.instruction?.en || st.instruction_bn;
                    const timerMinutes = st.timerMinutes || (st.timestamp ? 5 : null);
                    const timerSeconds = activeTimers[stepNum] ?? (timerMinutes || 0) * 60;
                    const isRunning = !!timerRunning[stepNum];

                    return (
                      <div
                        key={stepNum}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                          isChecked
                            ? "bg-emerald-50/50 border-emerald-200 opacity-80"
                            : "bg-slate-50/60 border-slate-200/80 hover:bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start gap-3 sm:gap-4">
                          {/* Interactive Checkbox */}
                          <button
                            type="button"
                            onClick={() =>
                              setCheckedSteps((prev) => ({
                                ...prev,
                                [stepNum]: !prev[stepNum],
                              }))
                            }
                            className={`w-6 h-6 rounded-lg mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? "bg-emerald-600 text-white shadow-xs"
                                : "border-2 border-slate-300 hover:border-red-500 bg-white"
                            }`}
                          >
                            <Check size={14} strokeWidth={3} />
                          </button>

                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black uppercase tracking-wider text-red-600">
                                {t("Step", "ধাপ")}{" "}
                                {locale === "bn" ? toBengaliNumber(stepNum) : stepNum}
                              </span>
                            </div>

                            <p
                              className={`text-xs sm:text-sm font-medium leading-relaxed ${
                                isChecked ? "line-through text-slate-400" : "text-slate-800"
                              }`}
                            >
                              {instruction}
                            </p>

                            {/* Built-in Countdown Timer */}
                            {timerMinutes && (
                              <div className="pt-1 flex flex-wrap items-center gap-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-orange-100 text-orange-950 text-xs font-black shadow-2xs">
                                  <Clock size={13} className="text-orange-600" />
                                  <span>
                                    {timerSeconds > 0
                                      ? formatTimerDisplay(timerSeconds)
                                      : t("Time's Up! 🔔", "সময় শেষ! 🔔")}
                                  </span>
                                </div>

                                {activeTimers[stepNum] === undefined ? (
                                  <button
                                    type="button"
                                    onClick={() => startStepTimer(stepNum, timerMinutes)}
                                    className="px-2.5 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition-all active:scale-95"
                                  >
                                    {t("Start Timer", "টাইমার চালু")}
                                  </button>
                                ) : (
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => toggleStepTimer(stepNum)}
                                      className="p-1 rounded-lg bg-orange-200 hover:bg-orange-300 text-orange-900"
                                      title={isRunning ? "Pause" : "Resume"}
                                    >
                                      {isRunning ? <Pause size={12} /> : <Play size={12} />}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => resetStepTimer(stepNum, timerMinutes)}
                                      className="p-1 rounded-lg bg-orange-200 hover:bg-orange-300 text-orange-900"
                                      title="Reset"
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

          {/* Right Column: Scaled Ingredients List (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm sticky top-24 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-black text-slate-900 text-base sm:text-lg flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-red-600" />
                  <span>{t("Ingredients", "উপকরণসমূহ")}</span>
                </h3>
                <span className="text-xs font-bold text-slate-500">
                  {scaledServings} {t("servings", "জন")}
                </span>
              </div>

              {/* Scaled Ingredients Item List */}
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {recipe.ingredients &&
                  recipe.ingredients.map((item: any, idx: number) => {
                    const rawQty = parseFloat(item.quantity) || 1;
                    const scaledQty = Math.round(rawQty * servingsMultiplier * 10) / 10;
                    const name =
                      locale === "bn"
                        ? item.ingredient?.name_bn || item.ingredient?.name_en || item.name_bn
                        : item.ingredient?.name_en || item.name_en;
                    const unit =
                      locale === "bn"
                        ? item.unit_bn || item.unit_en || ""
                        : item.unit_en || "";

                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/60 transition-colors flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <span className="font-bold text-slate-800 font-bangla">
                          {name}
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-red-600 font-black shrink-0 shadow-2xs">
                          {locale === "bn"
                            ? `${toBengaliNumber(scaledQty)} ${unit}`
                            : `${scaledQty} ${unit}`}
                        </span>
                      </div>
                    );
                  })}
              </div>

              {/* Smart Substitutions if present */}
              {recipe.substitutions && recipe.substitutions.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs space-y-1.5 font-bangla">
                  <div className="font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                    <span>💡</span>
                    <span>{t("Smart Substitutions", "বিকল্প উপকরণ")}</span>
                  </div>
                  {recipe.substitutions.map((sub: any, sIdx: number) => (
                    <div key={sIdx} className="text-amber-800 text-[11px] leading-relaxed">
                      <span className="font-bold">
                        {locale === "bn" ? sub.ingredient?.bn || sub.ingredient_bn : sub.ingredient?.en || sub.ingredient_en}:
                      </span>{" "}
                      {locale === "bn"
                        ? sub.substitute?.bn || sub.substitute_bn
                        : sub.substitute?.en || sub.substitute_en}
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Action CTA */}
              <button
                onClick={handleCopyGroceryList}
                className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                {copiedGrocery ? (
                  <>
                    <Check size={16} className="text-emerald-400" />
                    <span>{t("Copied to Clipboard!", "ক্লিপবোর্ডে কপি হয়েছে!")}</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    <span>{t("Copy Full Shopping List", "সম্পূর্ণ ফর্দ কপি করুন")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Alert Modal */}
      <AlertModal
        isOpen={alert.isOpen}
        onClose={() => setAlert({ ...alert, isOpen: false })}
        title={alert.title}
        message={alert.message}
        type={alert.type}
      />

      {/* Report Modal */}
      {showReport && (
        <ReportModal
          onClose={() => setShowReport(false)}
          recipeId={recipe.id}
        />
      )}
    </div>
  );
}
