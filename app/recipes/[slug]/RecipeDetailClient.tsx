"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Users,
  CookingPot,
  Play,
  ArrowLeft,
  Printer,
  Flag,
  X,
  Heart,
  Basket,
  CheckCircle,
  Copy,
  Check,
  Pause,
  ArrowCounterClockwise,
  Scales,
  Flame,
  BookmarkSimple,
  ShareNetwork,
  Bell,
  Lightbulb,
  CircleNotch,
} from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RecipeImage from "@/components/RecipeImage";
import ReportModal from "@/components/ReportModal";
import AlertModal from "@/components/AlertModal";
import { useActiveUser } from "@/hooks/useActiveUser";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import {
  toggleFavorite,
  getUserFavorites,
  toggleWishlistIngredient,
  getUserWishlist,
  startCooking,
} from "@/app/actions/user";
import { getAccessToken } from "@/lib/clientAuth";
import { scaleIngredientQuantity } from "@/lib/quantity";
import { EASE, SPRING, BACKDROP_VARIANTS, MODAL_VARIANTS } from "@/lib/motion";

type Props = {
  recipe: any;
  videoStats: any;
};

export default function RecipeDetailClient({ recipe }: Props) {
  const { locale, t } = useLanguage();
  const [videoOpen, setVideoOpen] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const { user } = useActiveUser();

  // Interactive Serving Scaler (1x, 2x, 4x)
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(1);
  // Checkable ingredient checklist
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  // Checkable step completion
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  // Per-step countdown timers
  const [activeTimers, setActiveTimers] = useState<Record<number, number>>({});
  const [timerRunning, setTimerRunning] = useState<Record<number, boolean>>({});

  const [copiedGrocery, setCopiedGrocery] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
  const [isFavorite, setIsFavorite] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [wishlistNames, setWishlistNames] = useState<string[]>([]);
  const [alert, setAlert] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "info" | "success" | "error",
  });

  const setButtonLoading = (key: string, val: boolean) => {
    setLoadingStates((prev) => ({ ...prev, [key]: val }));
  };

  useEffect(() => {
    if (!user) return;
    getAccessToken().then((token) => {
      if (!token) return;
      getUserFavorites(token).then((favs) => setIsFavorite(favs.includes(recipe.id)));
      getUserWishlist(token).then((list) => {
        setWishlistIds(list.filter((i) => i.ingredientId).map((i) => i.ingredientId!) as number[]);
        setWishlistNames(list.map((i) => i.name_en));
      });
    });
  }, [user, recipe.id]);

  // Timer tick interval
  useEffect(() => {
    const anyRunning = Object.values(timerRunning).some(Boolean);
    if (!anyRunning) return;
    const interval = setInterval(() => {
      setActiveTimers((prev) => {
        const next = { ...prev };
        let changed = false;
        Object.keys(next).forEach((key) => {
          const stepNum = Number(key);
          if (timerRunning[stepNum] && next[stepNum] > 0) {
            next[stepNum] -= 1;
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const title = locale === "bn" ? recipe.title_bn || recipe.title_en : recipe.title_en;
  const description =
    recipe.blogContent?.intro_en ||
    (recipe.description && (locale === "bn" ? recipe.description.bn : recipe.description.en)) ||
    t(
      "A thoughtfully tested recipe with structured measurements and built-in step timers.",
      "সঠিক মাপ ও ধাপভিত্তিক টাইমারসহ যত্ন সহকারে তৈরি সুস্বাদু রেসিপি।"
    );

  const macros = recipe.macros || { calories: 380, protein: 24, carbs: 36, fats: 14 };
  const baseServings = recipe.servings || 4;
  const scaledServings = baseServings * servingsMultiplier;
  const ingredientsList: any[] = recipe.ingredients || [];
  const stepsList: any[] = recipe.steps || [];

  const readyIngCount = Object.values(checkedIngredients).filter(Boolean).length;
  const doneStepsCount = Object.values(checkedSteps).filter(Boolean).length;

  const startStepTimer = (stepNum: number, minutes: number) => {
    setActiveTimers((prev) => ({
      ...prev,
      [stepNum]: prev[stepNum] ?? minutes * 60,
    }));
    setTimerRunning((prev) => ({ ...prev, [stepNum]: true }));
  };

  const toggleStepTimer = (stepNum: number) => {
    setTimerRunning((prev) => ({ ...prev, [stepNum]: !prev[stepNum] }));
  };

  const resetStepTimer = (stepNum: number, minutes: number) => {
    setTimerRunning((prev) => ({ ...prev, [stepNum]: false }));
    setActiveTimers((prev) => ({ ...prev, [stepNum]: minutes * 60 }));
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleCopyGroceryList = () => {
    const header = `${title} — ${t("Shopping List", "বাজারের ফর্দ")} (${scaledServings} ${t("servings", "জন")}):\n`;
    const items = ingredientsList
      .map((item) => {
        const name =
          locale === "bn"
            ? item.ingredient?.name_bn || item.ingredient?.name_en || item.name_bn
            : item.ingredient?.name_en || item.name_en;
        const unit = locale === "bn" ? item.unit_bn || item.unit_en || "" : item.unit_en || "";
        const scaled = scaleIngredientQuantity(
          item.quantity,
          servingsMultiplier,
          item.unit_en || unit,
          locale
        );
        return `• [ ] ${scaled} ${unit} ${name}`.trim();
      })
      .join("\n");
    navigator.clipboard.writeText(header + items);
    setCopiedGrocery(true);
    setTimeout(() => setCopiedGrocery(false), 2400);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href }).catch(() => {});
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
        message: t("Please sign in to save favorites.", "পছন্দে যোগ করতে সাইন ইন করুন।"),
        type: "info",
      });
      return;
    }
    setButtonLoading("favorite", true);
    try {
      const token = await getAccessToken();
      if (!token) return;
      const res = await toggleFavorite(token, recipe.id);
      if (res.success) setIsFavorite(res.action === "added");
    } catch {
      setAlert({
        isOpen: true,
        title: t("Update failed", "আপডেট ব্যর্থ"),
        message: t("Could not update favorites right now.", "কিছুক্ষণ পর আবার চেষ্টা করুন।"),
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
        message: t("Please sign in to use your wishlist.", "উইশলিস্ট ব্যবহার করতে সাইন ইন করুন।"),
        type: "info",
      });
      return;
    }
    const token = await getAccessToken();
    if (!token) return;
    setButtonLoading(`wl-${item.ingredient.id}`, true);
    try {
      const res = await toggleWishlistIngredient({
        accessToken: token,
        ingredientId: item.ingredient.id,
        name_en: item.ingredient.name_en,
        name_bn: item.ingredient.name_bn,
      });
      if (res.success) {
        if (res.action === "added") {
          setWishlistIds((p) => [...p, item.ingredient.id]);
          setWishlistNames((p) => [...p, item.ingredient.name_en]);
        } else {
          setWishlistIds((p) => p.filter((id) => id !== item.ingredient.id));
          setWishlistNames((p) => p.filter((n) => n !== item.ingredient.name_en));
        }
      }
    } finally {
      setButtonLoading(`wl-${item.ingredient.id}`, false);
    }
  }

  async function handleStartCooking() {
    if (!user) {
      const el = document.getElementById("cooking-steps-section");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setButtonLoading("cooking", true);
    try {
      const token = await getAccessToken();
      if (!token) return;
      const res = await startCooking(token, recipe.id);
      if (res) {
        window.dispatchEvent(new CustomEvent("refreshCookingProgress"));
        setAlert({
          isOpen: true,
          title: t("Cooking started", "রান্না শুরু হয়েছে"),
          message: t(
            "Track your progress at the bottom right while you cook.",
            "নিচের ডানদিকে রান্নার অগ্রগতি দেখুন।"
          ),
          type: "success",
        });
      }
    } finally {
      setButtonLoading("cooking", false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar />

      {/* Toast Notification */}
      <AnimatePresence>
        {(copiedGrocery || shareToast) && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: EASE }}
            role="status"
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] px-4 py-2.5 rounded-full bg-[var(--color-ink)] text-[var(--color-surface)] text-xs sm:text-sm font-semibold shadow-xl flex items-center gap-2"
          >
            <Check size={15} weight="bold" className="text-[var(--color-turmeric)]" />
            <span>
              {copiedGrocery
                ? t("Shopping list copied", "বাজারের ফর্দ কপি হয়েছে")
                : t("Recipe link copied", "রেসিপি লিংক কপি হয়েছে")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
        {/* Contextual Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-2 text-xs sm:text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors"
          >
            <ArrowLeft size={16} weight="bold" />
            <span>{t("Back to All Recipes", "সব রেসিপিতে ফিরুন")}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleFavorite}
              disabled={loadingStates["favorite"]}
              aria-label={isFavorite ? t("Remove favorite", "পছন্দ সরান") : t("Save favorite", "পছন্দে যোগ করুন")}
              aria-pressed={isFavorite}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 ${
                isFavorite
                  ? "bg-[var(--color-terracotta-soft)] border-[var(--color-terracotta)] text-[var(--color-terracotta-text)]"
                  : "bg-[var(--color-card)] border-[var(--color-border)] text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)]"
              }`}
            >
              <Heart size={18} weight={isFavorite ? "fill" : "regular"} />
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label={t("Share recipe", "শেয়ার করুন")}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] active:scale-[0.97] transition-[transform,color] duration-150"
            >
              <ShareNetwork size={18} weight="regular" />
            </button>

            <Link
              href={`/recipes/${recipe.slug}/print`}
              aria-label={t("Print recipe", "প্রিন্ট করুন")}
              className="min-w-[44px] min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-xs font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
            >
              <Printer size={17} weight="regular" />
              <span className="hidden sm:inline">{t("Print", "প্রিন্ট")}</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowReport(true)}
              aria-label={t("Report issue", "সমস্যা জানান")}
              className="min-w-[44px] min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-xs font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
            >
              <Flag size={16} weight="regular" />
              <span className="hidden sm:inline">{t("Report", "রিপোর্ট")}</span>
            </button>
          </div>
        </div>

        {/* H1 — Editorial Split Cook Mode */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Hero + Macros + Step-by-Step Instructions */}
          <div className="lg:col-span-8 space-y-6">
            {/* Editorial Title + Hero Photo */}
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] border border-[var(--color-border)]">
                  {recipe.cuisine || "Classic"}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[var(--color-surface-subtle)] text-[var(--color-ink-soft)] border border-[var(--color-border)]">
                  {recipe.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[var(--color-surface-subtle)] text-[var(--color-ink-soft)] border border-[var(--color-border)]">
                  {recipe.difficulty || "Medium"}
                </span>
              </div>

              <h1
                className="font-display font-semibold text-[var(--color-ink)] leading-[1.08] tracking-[-0.025em]"
                style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)" }}
              >
                {title}
              </h1>

              {description && (
                <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed max-w-[65ch]">
                  {description}
                </p>
              )}

              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
                <RecipeImage
                  src={recipe.image}
                  alt={title}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
            </header>

            {/* Primary CTA + Tabular Timing & Nutrition Ledger */}
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--color-border)]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleStartCooking}
                    disabled={loadingStates["cooking"]}
                    className="btn-b4 min-h-[46px] px-6 py-2.5 text-sm"
                  >
                    {loadingStates["cooking"] ? (
                      <CircleNotch size={17} className="animate-spin" />
                    ) : (
                      <CookingPot size={17} weight="duotone" />
                    )}
                    <span>{t("Start Cooking", "রান্না শুরু করুন")}</span>
                  </button>

                  {recipe.youtube_id && (
                    <button
                      type="button"
                      onClick={() => setVideoOpen(true)}
                      className="btn-b4-ghost min-h-[46px] px-5 py-2.5 text-sm"
                    >
                      <Play size={15} weight="fill" className="text-[var(--color-terracotta-text)]" />
                      <span>{t("Watch Video", "ভিডিও দেখুন")}</span>
                    </button>
                  )}
                </div>

                {/* Per-serving note */}
                <span className="text-xs font-mono text-[var(--color-ink-muted)]">
                  {t("Per serving macros", "প্রতি পরিবেশনের পুষ্টিমান")}
                </span>
              </div>

              {/* Time & Servings Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                    <Clock size={14} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                    <span>{t("Prep", "প্রস্তুতি")}</span>
                  </div>
                  <div className="font-mono text-base font-semibold text-[var(--color-ink)] mt-1 tabular-nums">
                    {locale === "bn"
                      ? `${toBengaliNumber(recipe.prep_time || 15)} মি.`
                      : `${recipe.prep_time || 15} min`}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                    <CookingPot size={14} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                    <span>{t("Cook", "রান্না")}</span>
                  </div>
                  <div className="font-mono text-base font-semibold text-[var(--color-ink)] mt-1 tabular-nums">
                    {locale === "bn"
                      ? `${toBengaliNumber(recipe.cook_time || 20)} মি.`
                      : `${recipe.cook_time || 20} min`}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                    <Users size={14} weight="duotone" className="text-[var(--color-coriander-text)]" />
                    <span>{t("Servings", "পরিবেশন")}</span>
                  </div>
                  <div className="font-mono text-base font-semibold text-[var(--color-ink)] mt-1 tabular-nums">
                    {locale === "bn" ? toBengaliNumber(scaledServings) : scaledServings}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                    <Scales size={14} weight="duotone" className="text-[var(--color-turmeric-text)]" />
                    <span>{t("Calories", "ক্যালোরি")}</span>
                  </div>
                  <div className="font-mono text-base font-semibold text-[var(--color-ink)] mt-1 tabular-nums">
                    {locale === "bn" ? `${toBengaliNumber(macros.calories)}` : macros.calories} kcal
                  </div>
                </div>
              </div>

              {/* Macros Bar */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ink-muted)] flex items-center justify-center gap-1">
                    <Flame size={12} weight="fill" className="text-[var(--color-terracotta-text)]" />
                    <span>{t("Protein", "প্রোটিন")}</span>
                  </div>
                  <div className="font-mono text-lg font-bold text-[var(--color-terracotta-text)] mt-0.5 tabular-nums">
                    {locale === "bn" ? `${toBengaliNumber(macros.protein)}g` : `${macros.protein}g`}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ink-muted)]">
                    {t("Carbs", "কার্বস")}
                  </div>
                  <div className="font-mono text-lg font-bold text-[var(--color-ink)] mt-0.5 tabular-nums">
                    {locale === "bn" ? `${toBengaliNumber(macros.carbs)}g` : `${macros.carbs}g`}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ink-muted)]">
                    {t("Fats", "ফ্যাট")}
                  </div>
                  <div className="font-mono text-lg font-bold text-[var(--color-ink)] mt-0.5 tabular-nums">
                    {locale === "bn" ? `${toBengaliNumber(macros.fats)}g` : `${macros.fats}g`}
                  </div>
                </div>
              </div>
            </div>

            {/* Numbered Step-by-Step Instructions with Per-Step Countdown Timers */}
            <section
              id="cooking-steps-section"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-7 space-y-5 scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2.5">
                  <CheckCircle size={22} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--color-ink)]">
                    {t("Cooking Steps", "প্রস্তুত প্রণালী")}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full font-mono text-xs font-semibold bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink-soft)] tabular-nums">
                  {locale === "bn"
                    ? `${toBengaliNumber(doneStepsCount)} / ${toBengaliNumber(stepsList.length)} সম্পন্ন`
                    : `${doneStepsCount} / ${stepsList.length} done`}
                </span>
              </div>

              <ol className="space-y-4">
                {stepsList.map((st: any, idx: number) => {
                  const stepNum = st.step_number || idx + 1;
                  const isDone = Boolean(checkedSteps[stepNum]);
                  const instruction =
                    locale === "bn"
                      ? st.instruction_bn || st.instruction?.bn || st.instruction_en || st.instruction?.en
                      : st.instruction_en || st.instruction?.en || st.instruction_bn;
                  const tip = st.tip
                    ? locale === "bn"
                      ? st.tip.bn || st.tip.en
                      : st.tip.en
                    : null;
                  const timerMinutes: number | null =
                    typeof st.timerMinutes === "number" && st.timerMinutes > 0
                      ? st.timerMinutes
                      : null;
                  const timerSeconds = activeTimers[stepNum] ?? (timerMinutes || 0) * 60;
                  const isRunning = Boolean(timerRunning[stepNum]);

                  return (
                    <li
                      key={stepNum}
                      className={`p-4 sm:p-5 rounded-2xl border transition-colors duration-150 ${
                        isDone
                          ? "bg-[var(--color-coriander-soft)]/55 border-[var(--color-coriander)]/40"
                          : "bg-[var(--color-surface)] border-[var(--color-border)]"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          type="button"
                          aria-pressed={isDone}
                          aria-label={t(`Mark step ${stepNum} done`, `ধাপ ${stepNum} সম্পন্ন`)}
                          onClick={() =>
                            setCheckedSteps((prev) => ({
                              ...prev,
                              [stepNum]: !prev[stepNum],
                            }))
                          }
                          className={`min-w-[32px] min-h-[32px] mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                            isDone
                              ? "bg-[var(--color-coriander)] border-[var(--color-coriander)] text-white"
                              : "border-[var(--color-border-strong)] bg-[var(--color-card)] text-transparent hover:border-[var(--color-terracotta)]"
                          }`}
                        >
                          <Check size={14} weight="bold" />
                        </button>

                        <div className="flex-1 min-w-0 space-y-2.5">
                          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-terracotta-text)] tabular-nums">
                            {t("Step", "ধাপ")}{" "}
                            {locale === "bn" ? toBengaliNumber(stepNum) : String(stepNum).padStart(2, "0")}
                          </div>

                          <p
                            className={`text-sm sm:text-[15px] leading-relaxed max-w-[65ch] ${
                              isDone
                                ? "line-through text-[var(--color-ink-muted)]"
                                : "text-[var(--color-ink)]"
                            }`}
                          >
                            {instruction}
                          </p>

                          {tip && (
                            <div className="p-3 rounded-xl bg-[var(--color-turmeric-soft)] text-[var(--color-turmeric-text)] text-xs leading-relaxed flex items-start gap-2">
                              <Lightbulb size={15} weight="duotone" className="shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </div>
                          )}

                          {timerMinutes && (
                            <div className="pt-1 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-mono text-xs font-semibold tabular-nums">
                                <Clock size={13} weight="duotone" />
                                {timerSeconds > 0 ? (
                                  <span>{formatTimer(timerSeconds)}</span>
                                ) : (
                                  <span className="inline-flex items-center gap-1">
                                    <Bell size={13} weight="fill" />
                                    {t("Time's up!", "সময় শেষ!")}
                                  </span>
                                )}
                              </span>

                              {activeTimers[stepNum] === undefined ? (
                                <button
                                  type="button"
                                  onClick={() => startStepTimer(stepNum, timerMinutes)}
                                  className="min-h-[36px] px-3.5 py-1 rounded-full bg-[var(--color-terracotta)] hover:bg-[var(--color-terracotta-hover)] text-white text-xs font-semibold active:scale-[0.97] transition-[transform,background-color] duration-150"
                                >
                                  {t("Start Timer", "টাইমার চালু")}
                                </button>
                              ) : (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => toggleStepTimer(stepNum)}
                                    aria-label={isRunning ? t("Pause timer", "বিরতি") : t("Resume timer", "চালু")}
                                    className="min-w-[36px] min-h-[36px] rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-ink)] flex items-center justify-center hover:bg-[var(--color-surface-subtle)] transition-colors"
                                  >
                                    {isRunning ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => resetStepTimer(stepNum, timerMinutes)}
                                    aria-label={t("Reset timer", "রিসেট")}
                                    className="min-w-[36px] min-h-[36px] rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-ink)] flex items-center justify-center hover:bg-[var(--color-surface-subtle)] transition-colors"
                                  >
                                    <ArrowCounterClockwise size={14} weight="bold" />
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>

          {/* Right 4 Columns: Sticky Scaled Ingredient Ledger & Checklist */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2">
                  <Basket size={20} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                  <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    {t("Ingredients", "উপকরণসমূহ")}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">
                  {locale === "bn"
                    ? `${toBengaliNumber(readyIngCount)}/${toBengaliNumber(ingredientsList.length)}`
                    : `${readyIngCount}/${ingredientsList.length}`}
                </span>
              </div>

              {/* Interactive Serving Scaler (1x / 2x / 4x) */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[var(--color-ink-soft)] tabular-nums">
                  {locale === "bn"
                    ? `${toBengaliNumber(scaledServings)} জন পরিবেশন`
                    : `Serves ${scaledServings}`}
                </span>
                <div
                  role="group"
                  aria-label={t("Scale servings", "পরিমাণ স্কেল")}
                  className="inline-flex items-center p-1 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
                >
                  {[1, 2, 4].map((scale) => {
                    const active = servingsMultiplier === scale;
                    return (
                      <button
                        key={scale}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setServingsMultiplier(scale)}
                        className={`relative min-w-[42px] min-h-[34px] px-2.5 rounded-full font-mono text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? "text-white"
                            : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="detail-scaler-pill"
                            transition={SPRING}
                            className="absolute inset-0 rounded-full bg-[var(--color-terracotta)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{scale}x</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Checkable Ingredient Rows */}
              <ul className="space-y-2 max-h-[30rem] overflow-y-auto pr-1">
                {ingredientsList.map((item, idx) => {
                  const isChecked = Boolean(checkedIngredients[idx]);
                  const name =
                    locale === "bn"
                      ? item.ingredient?.name_bn || item.ingredient?.name_en || item.name_bn
                      : item.ingredient?.name_en || item.name_en;
                  const unit = locale === "bn" ? item.unit_bn || item.unit_en || "" : item.unit_en || "";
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
                    <li
                      key={idx}
                      className={`p-2.5 rounded-xl border flex items-start justify-between gap-2.5 transition-colors ${
                        isChecked
                          ? "bg-[var(--color-coriander-soft)]/50 border-[var(--color-coriander)]/35"
                          : "bg-[var(--color-surface)] border-[var(--color-border)]"
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isChecked}
                        onClick={() =>
                          setCheckedIngredients((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }))
                        }
                        className="flex-1 min-w-0 flex items-start gap-2.5 text-left"
                      >
                        <span
                          className={`w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? "bg-[var(--color-coriander)] border-[var(--color-coriander)] text-white"
                              : "border-[var(--color-border-strong)] bg-[var(--color-card)] text-transparent"
                          }`}
                        >
                          <Check size={12} weight="bold" />
                        </span>
                        <span
                          className={`text-xs sm:text-sm font-medium whitespace-normal break-words leading-snug ${
                            isChecked
                              ? "line-through text-[var(--color-ink-muted)]"
                              : "text-[var(--color-ink)]"
                          }`}
                        >
                          {name}
                        </span>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded-md bg-[var(--color-card)] border border-[var(--color-border)] font-mono text-xs font-semibold text-[var(--color-terracotta-text)] tabular-nums text-right whitespace-nowrap">
                          {scaledQty} {unit}
                        </span>
                        {ingId && (
                          <button
                            type="button"
                            onClick={() => handleToggleWishlist(item)}
                            disabled={loadingStates[`wl-${ingId}`]}
                            aria-label={
                              isWishlisted
                                ? t(`Remove ${name} from wishlist`, `${name} সরান`)
                                : t(`Add ${name} to wishlist`, `${name} যোগ করুন`)
                            }
                            aria-pressed={isWishlisted}
                            className={`min-w-[30px] min-h-[30px] flex items-center justify-center rounded-md border transition-colors ${
                              isWishlisted
                                ? "bg-[var(--color-terracotta)] border-[var(--color-terracotta)] text-white"
                                : "bg-[var(--color-card)] border-[var(--color-border)] text-[var(--color-ink-muted)] hover:text-[var(--color-terracotta-text)]"
                            }`}
                          >
                            <BookmarkSimple size={13} weight={isWishlisted ? "fill" : "regular"} />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Substitutions */}
              {recipe.substitutions && recipe.substitutions.length > 0 && (
                <div className="p-3.5 rounded-xl bg-[var(--color-turmeric-soft)] text-[var(--color-turmeric-text)] text-xs space-y-1.5">
                  <div className="font-semibold flex items-center gap-1.5">
                    <Lightbulb size={15} weight="duotone" className="shrink-0" />
                    <span>{t("Smart Swaps", "বিকল্প উপকরণ")}</span>
                  </div>
                  {recipe.substitutions.map((sub: any, sIdx: number) => (
                    <p key={sIdx} className="leading-relaxed">
                      <strong>
                        {locale === "bn" ? sub.ingredient?.bn : sub.ingredient?.en}
                      </strong>
                      {" → "}
                      {locale === "bn" ? sub.substitute?.bn : sub.substitute?.en}
                    </p>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleCopyGroceryList}
                className="btn-b4-ghost w-full min-h-[44px] px-4 py-2.5 text-sm"
              >
                {copiedGrocery ? (
                  <>
                    <Check size={16} weight="bold" className="text-[var(--color-coriander-text)]" />
                    <span>{t("Copied!", "কপি হয়েছে!")}</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} weight="duotone" />
                    <span>{t("Copy Shopping List", "বাজারের ফর্দ কপি করুন")}</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      </main>

      <Footer />

      {/* Video Modal */}
      <AnimatePresence>
        {videoOpen && recipe.youtube_id && (
          <motion.div
            variants={BACKDROP_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label={t("Recipe video player", "রেসিপি ভিডিও")}
            className="fixed inset-0 z-[160] bg-[#14110F]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setVideoOpen(false);
            }}
          >
            <motion.div
              variants={MODAL_VARIANTS}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
                <span className="text-sm font-semibold truncate text-[var(--color-ink)]">{title}</span>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label={t("Close video", "ভিডিও বন্ধ করুন")}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-[var(--color-surface-subtle)] text-[var(--color-ink)]"
                >
                  <X size={18} weight="bold" />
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AlertModal
        isOpen={alert.isOpen}
        onClose={() => setAlert({ ...alert, isOpen: false })}
        title={alert.title}
        message={alert.message}
        type={alert.type}
      />

      {showReport && (
        <ReportModal onClose={() => setShowReport(false)} recipeId={recipe.id} />
      )}
    </div>
  );
}
