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
  Bell,
  Lightbulb,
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
import { scaleIngredientQuantity } from "@/lib/quantity";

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
        const name = locale === "bn" ? item.ingredient?.name_bn || item.ingredient?.name_en || item.name_bn : item.ingredient?.name_en || item.name_en;
        const unit = locale === "bn" ? item.unit_bn || item.unit_en || "" : item.unit_en || "";
        const scaled = scaleIngredientQuantity(item.quantity, servingsMultiplier, item.unit_en || unit, locale);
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
      } else {
        setAlert({
          isOpen: true,
          title: t("Could not update favorites", "পছন্দ আপডেট ব্যর্থ হয়েছে"),
          message: t("Please try again in a moment.", "কিছুক্ষণ পর আবার চেষ্টা করুন।"),
          type: "error",
        });
      }
    } catch {
      setAlert({
        isOpen: true,
        title: t("Could not update favorites", "পছন্দ আপডেট ব্যর্থ হয়েছে"),
        message: t("Network error while updating favorites.", "নেটওয়ার্ক ত্রুটির কারণে আপডেট করা যায়নি।"),
        type: "error",
      });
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
      } else {
        setAlert({
          isOpen: true,
          title: t("Wishlist update failed", "উইশলিস্ট আপডেট ব্যর্থ হয়েছে"),
          message: t("Please try again.", "আবার চেষ্টা করুন।"),
          type: "error",
        });
      }
    } catch {
      setAlert({
        isOpen: true,
        title: t("Wishlist update failed", "উইশলিস্ট আপডেট ব্যর্থ হয়েছে"),
        message: t("Network error while updating wishlist.", "নেটওয়ার্ক ত্রুটির কারণে আপডেট করা যায়নি।"),
        type: "error",
      });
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
          title: t("Cooking started", "রান্না শুরু হয়েছে"),
          message: t("Check the progress tracker at the bottom right.", "নিচের ডানদিকে রান্নার অগ্রগতি দেখুন।"),
          type: "success",
        });
      } else {
        setAlert({
          isOpen: true,
          title: t("Could not start cooking", "রান্না শুরু করা যায়নি"),
          message: t("Please try again.", "আবার চেষ্টা করুন।"),
          type: "error",
        });
      }
    } catch {
      setAlert({
        isOpen: true,
        title: t("Could not start cooking", "রান্না শুরু করা যায়নি"),
        message: t("Network error while starting cooking tracker.", "নেটওয়ার্ক ত্রুটির কারণে ট্র্যাকার চালু করা যায়নি।"),
        type: "error",
      });
    } finally {
      setButtonLoading("cooking", false);
    }
  }

  return (
    <div className={`min-h-screen bg-stone-50 text-stone-900 pb-20 ${locale === "bn" ? "font-bangla" : ""}`}>
      {/* Toast Notifier */}
      <AnimatePresence>
        {(copiedGrocery || shareToast) && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[200] px-5 py-3 rounded-lg bg-stone-900 text-white text-xs sm:text-sm font-semibold shadow-xl flex items-center gap-2 border border-stone-700"
          >
            <Check size={16} className="text-lime-400" />
            <span>
              {copiedGrocery
                ? t("Grocery list copied to clipboard!", "বাজারের তালিকা ক্লিপবোর্ডে কপি হয়েছে!")
                : t("Recipe link copied!", "রেসিপি লিংক কপি হয়েছে!")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Sub-Header */}
      <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-2 min-h-[44px] px-2 text-stone-700 hover:text-stone-900 font-semibold text-xs sm:text-sm transition-colors"
          >
            <ArrowLeft size={16} />
            <span>{t("Back to Recipes", "সব রেসিপিতে ফিরুন")}</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <LanguageToggle />

            {/* Favorite Button */}
            <button
              type="button"
              onClick={handleToggleFavorite}
              disabled={loadingStates["favorite"]}
              aria-label={isFavorite ? t("Remove from favorites", "পছন্দ থেকে সরান") : t("Save to favorites", "পছন্দে যোগ করুন")}
              aria-pressed={isFavorite}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border transition-colors active:scale-95 ${
                isFavorite
                  ? "bg-orange-50 border-orange-200 text-orange-700"
                  : "bg-white border-stone-200 text-stone-700 hover:text-orange-700"
              }`}
            >
              <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            {/* Share Button */}
            <button
              type="button"
              onClick={handleShare}
              aria-label={t("Share recipe", "শেয়ার করুন")}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-700 hover:text-stone-900 transition-colors active:scale-95"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Recipe Info Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {/* Hero Image & Overlay */}
            <div className="relative aspect-video rounded-xl overflow-hidden border border-stone-200 group bg-stone-100">
              <img
                src={recipe.image || "/recipe-placeholder.svg"}
                alt={title}
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith("/recipe-placeholder.svg")) {
                    e.currentTarget.src = "/recipe-placeholder.svg";
                  }
                }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-transparent pointer-events-none" />

              {/* Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-orange-700 text-white">
                  {recipe.cuisine || "Special"}
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/95 text-stone-900">
                  {recipe.difficulty || "Easy"}
                </span>
              </div>

              {/* Bottom Details on Image */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
                  {title}
                </h1>
                {description && (
                  <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 mt-1.5 max-w-[65ch]">
                    {description}
                  </p>
                )}
              </div>
            </div>

            {/* Editorial Action Bar: Primary CTA Start Cooking + Secondary Actions */}
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleStartCooking}
                disabled={loadingStates["cooking"]}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-orange-700 hover:bg-orange-800 text-white font-semibold text-sm flex items-center gap-2 transition-colors active:scale-[0.98] disabled:opacity-60"
              >
                {loadingStates["cooking"] ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <ChefHat size={16} />
                )}
                <span>{t("Start Cooking", "রান্না শুরু করুন")}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {recipe.youtube_id && (
                  <button
                    type="button"
                    onClick={() => setVideoMode("modal")}
                    className="min-h-[44px] px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                  >
                    <Play size={14} className="text-orange-700" />
                    <span>{t("Watch Video", "ভিডিও দেখুন")}</span>
                  </button>
                )}

                <Link
                  href={`/recipes/${recipe.slug}/print`}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                >
                  <Printer size={14} />
                  <span>{t("Print", "প্রিন্ট")}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setShowReport(true)}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                >
                  <Flag size={14} />
                  <span>{t("Report", "রিপোর্ট")}</span>
                </button>
              </div>
            </div>

            {/* Quick Metrics & Servings Scaler Bar */}
            <div className="bg-white rounded-xl p-5 sm:p-6 border border-stone-200 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-stone-200">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-stone-700">
                    {t("Adjust Servings:", "পরিমাণ স্কেল করুন:")}
                  </span>
                  <div className="inline-flex items-center bg-stone-100 p-1 rounded-lg border border-stone-200">
                    {[1, 2, 4].map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        aria-pressed={servingsMultiplier === scale}
                        onClick={() => setServingsMultiplier(scale)}
                        className={`min-w-[40px] min-h-[36px] px-3 py-1 rounded-md text-xs font-semibold tabular-nums transition-colors ${
                          servingsMultiplier === scale
                            ? "bg-orange-700 text-white"
                            : "text-stone-700 hover:text-stone-900"
                        }`}
                      >
                        {scale}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* 1-Click Copy Grocery List CTA */}
                <button
                  type="button"
                  onClick={handleCopyGroceryList}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors active:scale-[0.98]"
                >
                  {copiedGrocery ? (
                    <>
                      <Check size={16} className="text-lime-700" />
                      <span className="text-lime-800">{t("Copied!", "কপি হয়েছে!")}</span>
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
                <div className="p-3.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-700 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-stone-600">
                      {t("Prep Time", "প্রস্তুতি")}
                    </div>
                    <div className="font-bold text-stone-900 text-sm sm:text-base tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.prep_time || 15) + " মি."
                        : `${recipe.prep_time || 15} mins`}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-700 shrink-0">
                    <ChefHat size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-stone-600">
                      {t("Cook Time", "রান্না")}
                    </div>
                    <div className="font-bold text-stone-900 text-sm sm:text-base tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(recipe.cook_time || 20) + " মি."
                        : `${recipe.cook_time || 20} mins`}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700 shrink-0">
                    <Users size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-stone-600">
                      {t("Serves", "পরিবেশন")}
                    </div>
                    <div className="font-bold text-stone-900 text-sm sm:text-base tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(scaledServings) + " জন"
                        : `${scaledServings} persons`}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-lime-50 border border-lime-200 flex items-center justify-center text-lime-700 shrink-0">
                    <Scale size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-stone-600">
                      {t("Calories", "ক্যালোরি")}
                    </div>
                    <div className="font-bold text-stone-900 text-sm sm:text-base tabular-nums">
                      {locale === "bn"
                        ? toBengaliNumber(macros.calories) + " kcal"
                        : `${macros.calories} kcal`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Nutritional Macro Summary */}
              <div className="pt-2">
                <div className="text-xs font-semibold text-stone-700 mb-2.5 flex items-center gap-1.5">
                  <Flame size={14} className="text-orange-700" />
                  <span>{t("Macronutrient Breakdown (per serving)", "ম্যাক্রো পুষ্টিমান (প্রতি পরিবেশন)")}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-stone-50 border border-stone-200 rounded-lg p-2.5">
                    <div className="text-xs font-semibold text-stone-600">
                      {t("Protein", "প্রোটিন")}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-orange-700 tabular-nums">
                      {locale === "bn" ? toBengaliNumber(macros.protein) + " গ্রাম" : `${macros.protein}g`}
                    </div>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-lg p-2.5">
                    <div className="text-xs font-semibold text-stone-600">
                      {t("Carbs", "কার্বস")}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-stone-900 tabular-nums">
                      {locale === "bn" ? toBengaliNumber(macros.carbs) + " গ্রাম" : `${macros.carbs}g`}
                    </div>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-lg p-2.5">
                    <div className="text-xs font-semibold text-stone-600">
                      {t("Fats", "ফ্যাট")}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-stone-900 tabular-nums">
                      {locale === "bn" ? toBengaliNumber(macros.fats) + " গ্রাম" : `${macros.fats}g`}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Preparation Steps with Interactive Checkboxes & Built-in Kitchen Timers */}
            <div className="bg-white rounded-xl p-5 sm:p-7 border border-stone-200 space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-orange-700 shrink-0" />
                    <span>{t("Cooking Steps & Timers", "প্রস্তুত প্রণালী ও কিচেন টাইমার")}</span>
                  </h2>
                  <p className="text-xs text-stone-600 font-medium mt-0.5 tabular-nums">
                    {recipe.steps ? recipe.steps.length : 0} {t("Steps in total", "টি ধাপ")}
                  </p>
                </div>

                <span className="text-xs font-semibold text-stone-700 bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-md tabular-nums">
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
                        className={`p-4 sm:p-5 rounded-lg border transition-colors ${
                          isChecked
                            ? "bg-lime-50/50 border-lime-200 opacity-85"
                            : "bg-stone-50/60 border-stone-200 hover:bg-white hover:border-stone-300"
                        }`}
                      >
                        <div className="flex items-start gap-3 sm:gap-4">
                          {/* Interactive Checkbox */}
                          <button
                            type="button"
                            aria-label={t(`Mark step ${stepNum} completed`, `ধাপ ${stepNum} সম্পন্ন চিহ্নিত করুন`)}
                            aria-pressed={isChecked}
                            onClick={() =>
                              setCheckedSteps((prev) => ({
                                ...prev,
                                [stepNum]: !prev[stepNum],
                              }))
                            }
                            className={`w-7 h-7 rounded-md mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? "bg-lime-700 text-white"
                                : "border-2 border-stone-300 hover:border-orange-700 bg-white text-transparent"
                            }`}
                          >
                            <Check size={14} strokeWidth={3} />
                          </button>

                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-orange-700 tabular-nums">
                                {t("Step", "ধাপ")}{" "}
                                {locale === "bn" ? toBengaliNumber(stepNum) : stepNum}
                              </span>
                            </div>

                            <p
                              className={`text-sm leading-relaxed max-w-[65ch] ${
                                isChecked ? "line-through text-stone-500" : "text-stone-800"
                              }`}
                            >
                              {instruction}
                            </p>

                            {/* Built-in Countdown Timer */}
                            {timerMinutes && (
                              <div className="pt-1 flex flex-wrap items-center gap-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-950 text-xs font-semibold">
                                  <Clock size={13} className="text-orange-700 shrink-0" />
                                  <span className="tabular-nums flex items-center gap-1">
                                    {timerSeconds > 0 ? (
                                      formatTimerDisplay(timerSeconds)
                                    ) : (
                                      <>
                                        <Bell size={13} className="text-orange-700" />
                                        <span>{t("Time's up!", "সময় শেষ!")}</span>
                                      </>
                                    )}
                                  </span>
                                </div>

                                {activeTimers[stepNum] === undefined ? (
                                  <button
                                    type="button"
                                    onClick={() => startStepTimer(stepNum, timerMinutes)}
                                    className="min-h-[36px] px-3 py-1.5 rounded-md bg-orange-700 hover:bg-orange-800 text-white font-semibold text-xs transition-colors active:scale-95"
                                  >
                                    {t("Start Timer", "টাইমার চালু")}
                                  </button>
                                ) : (
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => toggleStepTimer(stepNum)}
                                      className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md bg-orange-100 hover:bg-orange-200 text-orange-900 transition-colors"
                                      aria-label={isRunning ? t("Pause timer", "বিরতি") : t("Resume timer", "চালু")}
                                    >
                                      {isRunning ? <Pause size={14} /> : <Play size={14} />}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => resetStepTimer(stepNum, timerMinutes)}
                                      className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md bg-orange-100 hover:bg-orange-200 text-orange-900 transition-colors"
                                      aria-label={t("Reset timer", "রিসেট")}
                                    >
                                      <RotateCcw size={14} />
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
            <div className="bg-white rounded-xl p-5 sm:p-6 border border-stone-200 sticky top-24 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-base sm:text-lg flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-orange-700" />
                  <span>{t("Ingredients", "উপকরণসমূহ")}</span>
                </h3>
                <span className="text-xs font-semibold text-stone-600 tabular-nums">
                  {scaledServings} {t("servings", "জন")}
                </span>
              </div>

              {/* Scaled Ingredients Item List */}
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {recipe.ingredients &&
                  recipe.ingredients.map((item: any, idx: number) => {
                    const name =
                      locale === "bn"
                        ? item.ingredient?.name_bn || item.ingredient?.name_en || item.name_bn
                        : item.ingredient?.name_en || item.name_en;
                    const unit =
                      locale === "bn"
                        ? item.unit_bn || item.unit_en || ""
                        : item.unit_en || "";
                    const scaledQty = scaleIngredientQuantity(
                      item.quantity,
                      servingsMultiplier,
                      item.unit_en || unit,
                      locale
                    );
                    const ingId = item.ingredient?.id;
                    const isWishlisted = ingId
                      ? wishlistIds.includes(ingId)
                      : wishlistNames.includes(item.ingredient?.name_en || "");

                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-stone-50 hover:bg-stone-100/80 border border-stone-200 transition-colors flex items-center justify-between gap-2 text-xs sm:text-sm"
                      >
                        <span className="font-semibold text-stone-800 min-w-0 truncate">
                          {name}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="px-2.5 py-1 rounded-md bg-white border border-stone-200 text-orange-700 font-bold tabular-nums">
                            {scaledQty} {unit}
                          </span>
                          {ingId && (
                            <button
                              type="button"
                              onClick={() => handleToggleWishlist(item)}
                              disabled={loadingStates[`wishlist-${ingId}`]}
                              aria-label={
                                isWishlisted
                                  ? t(`Remove ${name} from wishlist`, `${name} উইশলিস্ট থেকে সরান`)
                                  : t(`Add ${name} to wishlist`, `${name} উইশলিস্টে যোগ করুন`)
                              }
                              aria-pressed={isWishlisted}
                              className={`min-w-[34px] min-h-[34px] flex items-center justify-center rounded-md border transition-colors ${
                                isWishlisted
                                  ? "bg-orange-700 border-orange-700 text-white"
                                  : "bg-white border-stone-200 text-stone-600 hover:text-orange-700"
                              }`}
                            >
                              <Bookmark size={13} fill={isWishlisted ? "currentColor" : "none"} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Smart Substitutions if present */}
              {recipe.substitutions && recipe.substitutions.length > 0 && (
                <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200 text-xs space-y-1.5">
                  <div className="font-semibold text-amber-900 flex items-center gap-1.5">
                    <Lightbulb size={14} className="text-amber-700 shrink-0" />
                    <span>{t("Smart Substitutions", "বিকল্প উপকরণ")}</span>
                  </div>
                  {recipe.substitutions.map((sub: any, sIdx: number) => (
                    <div key={sIdx} className="text-amber-900 text-xs leading-relaxed">
                      <span className="font-semibold">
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
                type="button"
                onClick={handleCopyGroceryList}
                className="w-full min-h-[44px] py-3 px-4 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {copiedGrocery ? (
                  <>
                    <Check size={16} className="text-lime-400" />
                    <span>{t("Copied to Clipboard!", "ক্লিপবোর্ডে কপি হয়েছে!")}</span>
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

      {/* Video Player Modal */}
      {videoMode !== "hidden" && recipe.youtube_id && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("Recipe video player", "রেসিপি ভিডিও")}
          className="fixed inset-0 z-[160] bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setVideoMode("hidden");
          }}
        >
          <div className="bg-stone-900 border border-stone-700 rounded-xl w-full max-w-3xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-stone-800 text-white">
              <span className="text-sm font-semibold truncate">{title}</span>
              <button
                type="button"
                onClick={() => setVideoMode("hidden")}
                aria-label={t("Close video", "ভিডিও বন্ধ করুন")}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md hover:bg-stone-800 text-stone-300"
              >
                <X size={18} />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${encodeURIComponent(recipe.youtube_id)}?autoplay=1`}
                title={title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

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
