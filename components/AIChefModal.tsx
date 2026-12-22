"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkle,
  X,
  CookingPot,
  Flame,
  Clock,
  Users,
  CheckCircle,
  Copy,
  Check,
  Play,
  Pause,
  ArrowCounterClockwise,
  Scales,
  ArrowRight,
  BookmarkSimple,
  Plus,
  Leaf,
  Wallet,
  Lightning,
  Lightbulb,
  Bell,
  WarningCircle,
  CircleNotch,
} from "@phosphor-icons/react";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { GeneratedRecipe } from "@/lib/aiChefEngine";
import { scaleIngredientQuantity } from "@/lib/quantity";
import { BACKDROP_VARIANTS, MODAL_VARIANTS, EASE } from "@/lib/motion";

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
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);
  const [engineUsed, setEngineUsed] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTimers, setActiveTimers] = useState<Record<number, number>>({});
  const [timerRunning, setTimerRunning] = useState<Record<number, boolean>>({});

  // Pre-sync selected pantry ingredients whenever modal opens or changes
  useEffect(() => {
    if (isOpen && initialIngredients.length > 0) {
      setIngredients(initialIngredients);
    }
  }, [isOpen, initialIngredients]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!Object.values(timerRunning).some(Boolean)) return;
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
      if (data.recipe.servings) setTargetServings(data.recipe.servings);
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

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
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
        const u = locale === "bn" ? i.unit.bn : i.unit.en;
        const q = scaleIngredientQuantity(i.quantity, scaleRatio, i.unit.en || u, locale);
        return `• ${q} ${u} ${i.name[locale] || i.name.en}`;
      })
      .join("\n")}\n\n${t("Steps", "ধাপসমূহ")}:\n${recipe.steps
      .map((s) => `${s.step_number}. ${s.instruction[locale] || s.instruction.en}`)
      .join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSave = () => {
    if (!recipe) return;
    try {
      const prev: GeneratedRecipe[] = JSON.parse(
        localStorage.getItem("wtc_saved_ai_recipes") || "[]"
      );
      localStorage.setItem(
        "wtc_saved_ai_recipes",
        JSON.stringify([recipe, ...prev.filter((r) => r.id !== recipe.id)])
      );
      setSaved(true);
      onRecipeSaved?.(recipe);
    } catch {}
  };

  const dietOptions = [
    { id: "High Protein", label: t("High Protein", "উচ্চ প্রোটিন"), Icon: Flame },
    { id: "Quick < 20m", label: t("Quick < 20m", "দ্রুত < ২০মি."), Icon: Lightning },
    { id: "Deshi Comfort", label: t("Deshi Comfort", "দেশীয় স্বাদ"), Icon: CookingPot },
    { id: "Budget Friendly", label: t("Budget", "সাশ্রয়ী"), Icon: Wallet },
    { id: "Low Carb", label: t("Low Carb", "লো কার্ব"), Icon: Leaf },
    { id: "Vegetarian", label: t("Vegetarian", "নিরামিষ"), Icon: Leaf },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#14110F]/70 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-chef-dialog-title"
            variants={MODAL_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-4xl bg-[var(--color-card)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Warm Cast-Iron Header */}
            <div className="relative p-5 sm:p-6 bg-[#1C1714] text-[#F5EFE8] border-b border-[#3E352F] shrink-0">
              <button
                type="button"
                onClick={onClose}
                aria-label={t("Close AI Chef Studio", "এআই শেফ বন্ধ করুন")}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-[#2B2420] hover:bg-[#3A312B] flex items-center justify-center text-[#F5EFE8] active:scale-[0.97] transition-[transform,background-color] duration-150"
              >
                <X size={18} weight="bold" />
              </button>
              <div className="flex items-center gap-3.5 pr-12">
                <div className="w-11 h-11 rounded-2xl bg-[var(--color-terracotta)]/25 border border-[var(--color-terracotta)]/50 flex items-center justify-center shrink-0">
                  <Sparkle size={22} weight="duotone" className="text-[#F09368]" />
                </div>
                <div>
                  <h2 id="ai-chef-dialog-title" className="font-display text-xl sm:text-2xl font-semibold">
                    {t("AI Chef Studio", "এআই শেফ স্টুডিও")}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#C4B9AB] mt-0.5 max-w-[60ch]">
                    {t(
                      "Synced with your pantry items — generate a practical bilingual recipe with timers and macros.",
                      "আপনার নির্বাচিত উপকরণ দিয়ে তাৎক্ষণিক দ্বিভাষিক রেসিপি, টাইমার ও পুষ্টিমান তৈরি করুন।"
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-[var(--color-surface)]">
              {/* Pantry Builder Card */}
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                    <CookingPot size={17} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                    <span>{t("Ingredients on Hand", "আপনার উপকরণসমূহ")}</span>
                    <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">
                      ({locale === "bn" ? toBengaliNumber(ingredients.length) : ingredients.length})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-[var(--color-ink-muted)]">{t("Servings:", "পরিবেশন:")}</span>
                    {[2, 4, 6].map((srv) => (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => setTargetServings(srv)}
                        className={`min-w-[34px] min-h-[32px] px-2.5 rounded-full font-mono text-xs font-semibold tabular-nums border transition-colors ${
                          targetServings === srv
                            ? "bg-[var(--color-ink)] text-[var(--color-surface)] border-[var(--color-ink)]"
                            : "bg-[var(--color-surface)] text-[var(--color-ink-soft)] border-[var(--color-border)]"
                        }`}
                      >
                        {locale === "bn" ? toBengaliNumber(srv) : srv}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chips */}
                <div className="flex flex-wrap gap-2">
                  {ingredients.map((ing, idx) => (
                    <button
                      key={`${ing}-${idx}`}
                      type="button"
                      onClick={() => removeIngredient(idx)}
                      className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-terracotta-text)] hover:opacity-85 transition-opacity"
                    >
                      <span>{ing}</span>
                      <X size={12} weight="bold" />
                    </button>
                  ))}

                  <div className="inline-flex items-center bg-[var(--color-surface)] border border-dashed border-[var(--color-border-strong)] rounded-full pl-3 pr-1 py-0.5 focus-within:border-[var(--color-terracotta)]">
                    <label htmlFor="ai-chef-add-ing" className="sr-only">
                      {t("Add ingredient", "উপকরণ যোগ করুন")}
                    </label>
                    <input
                      id="ai-chef-add-ing"
                      type="text"
                      value={newIngredient}
                      onChange={(e) => setNewIngredient(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addIngredient(newIngredient);
                        }
                      }}
                      placeholder={t("+ Add item...", "+ উপকরণ...")}
                      className="bg-transparent outline-none text-xs w-28 sm:w-36 text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
                    />
                    <button
                      type="button"
                      onClick={() => addIngredient(newIngredient)}
                      aria-label={t("Add ingredient", "যোগ করুন")}
                      className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-full text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)]"
                    >
                      <Plus size={14} weight="bold" />
                    </button>
                  </div>
                </div>

                {/* Diet Options */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                  {dietOptions.map(({ id, label, Icon }) => {
                    const active = diet === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDiet(id)}
                        className={`min-h-[48px] px-2.5 py-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 ${
                          active
                            ? "bg-[var(--color-terracotta)] text-white border-[var(--color-terracotta)]"
                            : "bg-[var(--color-surface)] text-[var(--color-ink-soft)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                        }`}
                      >
                        <Icon size={16} weight={active ? "fill" : "duotone"} />
                        <span className="truncate w-full text-center">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading || ingredients.length === 0}
                  className="btn-b4 w-full min-h-[48px] px-6 py-2.5 text-sm"
                >
                  {loading ? (
                    <>
                      <CircleNotch size={17} className="animate-spin" />
                      <span>{t("Crafting your recipe...", "রেসিপি তৈরি হচ্ছে...")}</span>
                    </>
                  ) : (
                    <>
                      <Sparkle size={17} weight="duotone" />
                      <span>{t("Generate Custom Recipe", "কাস্টম রেসিপি বানান")}</span>
                      <ArrowRight size={15} weight="bold" />
                    </>
                  )}
                </button>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="p-4 rounded-2xl bg-[var(--color-terracotta-soft)] border border-[var(--color-terracotta)]/40 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--color-terracotta-text)]"
                >
                  <div className="flex items-center gap-2">
                    <WarningCircle size={18} weight="duotone" className="shrink-0" />
                    <span>{error}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="btn-b4 min-h-[38px] px-4 py-1.5 text-xs"
                  >
                    {t("Retry", "আবার চেষ্টা")}
                  </button>
                </div>
              )}

              {/* Loading Skeleton */}
              {loading && !recipe && (
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-4 animate-pulse">
                  <div className="h-6 w-2/3 bg-[var(--color-surface-subtle)] rounded-full" />
                  <div className="h-4 w-full bg-[var(--color-surface-subtle)] rounded-full" />
                  <div className="grid grid-cols-4 gap-3 pt-2">
                    {[0, 1, 2, 3].map((k) => (
                      <div key={k} className="h-14 bg-[var(--color-surface-subtle)] rounded-xl" />
                    ))}
                  </div>
                </div>
              )}

              {/* Generated Recipe Output */}
              {recipe && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26, ease: EASE }}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden"
                >
                  <div className="p-5 sm:p-6 bg-[#1C1714] text-[#F5EFE8] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="px-2.5 py-0.5 rounded-full bg-[var(--color-terracotta)] text-white">
                          {recipe.cuisine}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#2B2420] text-[#F5EFE8]">
                          {recipe.diet}
                        </span>
                        {engineUsed && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#2B2420] text-[#C4B9AB]">
                            {engineUsed === "gemini" ? "Gemini AI" : "Chef Engine"}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleCopyList}
                          className="min-h-[34px] px-3 rounded-full bg-[#2B2420] hover:bg-[#3A312B] text-[#F5EFE8] text-xs font-medium inline-flex items-center gap-1.5"
                        >
                          {copied ? <Check size={13} weight="bold" /> : <Copy size={13} />}
                          <span>{copied ? t("Copied", "কপি হয়েছে") : t("Copy", "কপি")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleSave}
                          className="min-h-[34px] px-3 rounded-full bg-[var(--color-terracotta)] hover:bg-[var(--color-terracotta-hover)] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                        >
                          <BookmarkSimple size={13} weight={saved ? "fill" : "regular"} />
                          <span>{saved ? t("Saved", "সংরক্ষিত") : t("Save", "সংরক্ষণ")}</span>
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-semibold">
                      {locale === "bn" ? recipe.title.bn || recipe.title_bn : recipe.title.en || recipe.title_en}
                    </h3>
                    <p className="text-sm text-[#C4B9AB] max-w-[60ch]">
                      {locale === "bn" ? recipe.tagline.bn : recipe.tagline.en}
                    </p>

                    <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-[#E3D9CE] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} weight="duotone" className="text-[#F0BD42]" />
                        {recipe.totalTime}m
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} weight="duotone" />
                        {targetServings} srv
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Flame size={14} weight="duotone" className="text-[#F09368]" />
                        {recipe.macros.calories} kcal · {recipe.macros.protein}g P
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Scales size={14} weight="duotone" className="text-[#85CFA4]" />
                        {recipe.difficulty}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-5 space-y-3">
                      <h4 className="font-display text-base font-semibold text-[var(--color-ink)]">
                        {t("Ingredients", "উপকরণসমূহ")}
                      </h4>
                      <ul className="space-y-1.5">
                        {recipe.ingredients.map((i, idx) => {
                          const u = locale === "bn" ? i.unit.bn : i.unit.en;
                          const q = scaleIngredientQuantity(
                            i.quantity,
                            scaleRatio,
                            i.unit.en || u,
                            locale
                          );
                          return (
                            <li
                              key={idx}
                              className="px-3 py-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between gap-2 text-xs"
                            >
                              <span className="font-medium text-[var(--color-ink)]">
                                {locale === "bn" ? i.name.bn : i.name.en}
                              </span>
                              <span className="font-mono font-semibold text-[var(--color-terracotta-text)] tabular-nums shrink-0">
                                {q} {u}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                      {recipe.substitutions.length > 0 && (
                        <div className="p-3 rounded-xl bg-[var(--color-turmeric-soft)] text-[var(--color-turmeric-text)] text-xs space-y-1">
                          <div className="font-semibold inline-flex items-center gap-1.5">
                            <Lightbulb size={14} weight="duotone" />
                            <span>{t("Smart Swaps", "বিকল্প")}</span>
                          </div>
                          {recipe.substitutions.map((s, si) => (
                            <p key={si}>
                              <strong>{locale === "bn" ? s.ingredient.bn : s.ingredient.en}:</strong>{" "}
                              {locale === "bn" ? s.substitute.bn : s.substitute.en}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-7 space-y-3">
                      <h4 className="font-display text-base font-semibold text-[var(--color-ink)] flex items-center gap-2">
                        <CheckCircle size={17} weight="duotone" className="text-[var(--color-coriander-text)]" />
                        <span>{t("Steps & Timers", "ধাপ ও টাইমার")}</span>
                      </h4>
                      <ol className="space-y-2.5">
                        {recipe.steps.map((st) => {
                          const isDone = Boolean(checkedSteps[st.step_number]);
                          const hasTimer = typeof st.timerMinutes === "number" && st.timerMinutes > 0;
                          const secs = activeTimers[st.step_number] ?? (st.timerMinutes || 0) * 60;
                          const running = Boolean(timerRunning[st.step_number]);

                          return (
                            <li
                              key={st.step_number}
                              className={`p-3.5 rounded-xl border ${
                                isDone
                                  ? "bg-[var(--color-coriander-soft)]/50 border-[var(--color-coriander)]/35"
                                  : "bg-[var(--color-surface)] border-[var(--color-border)]"
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <button
                                  type="button"
                                  aria-pressed={isDone}
                                  onClick={() =>
                                    setCheckedSteps((p) => ({
                                      ...p,
                                      [st.step_number]: !p[st.step_number],
                                    }))
                                  }
                                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                                    isDone
                                      ? "bg-[var(--color-coriander)] border-[var(--color-coriander)] text-white"
                                      : "border-[var(--color-border-strong)]"
                                  }`}
                                >
                                  {isDone && <Check size={12} weight="bold" />}
                                </button>
                                <div className="space-y-1.5 flex-1">
                                  <p
                                    className={`text-xs sm:text-sm leading-relaxed ${
                                      isDone ? "line-through text-[var(--color-ink-muted)]" : "text-[var(--color-ink)]"
                                    }`}
                                  >
                                    {locale === "bn" ? st.instruction.bn : st.instruction.en}
                                  </p>
                                  {hasTimer && (
                                    <div className="flex items-center gap-1.5">
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-mono text-[11px] font-semibold tabular-nums">
                                        {secs > 0 ? formatTimer(secs) : <Bell size={12} weight="fill" />}
                                      </span>
                                      {activeTimers[st.step_number] === undefined ? (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setActiveTimers((p) => ({ ...p, [st.step_number]: st.timerMinutes! * 60 }));
                                            setTimerRunning((p) => ({ ...p, [st.step_number]: true }));
                                          }}
                                          className="px-2.5 py-0.5 rounded-full bg-[var(--color-terracotta)] text-white text-[11px] font-semibold"
                                        >
                                          {t("Start", "শুরু")}
                                        </button>
                                      ) : (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setTimerRunning((p) => ({ ...p, [st.step_number]: !p[st.step_number] }))
                                            }
                                            className="p-1 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-ink)]"
                                            aria-label="Toggle timer"
                                          >
                                            {running ? <Pause size={11} weight="fill" /> : <Play size={11} weight="fill" />}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setTimerRunning((p) => ({ ...p, [st.step_number]: false }));
                                              setActiveTimers((p) => ({ ...p, [st.step_number]: st.timerMinutes! * 60 }));
                                            }}
                                            className="p-1 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-ink)]"
                                            aria-label="Reset timer"
                                          >
                                            <ArrowCounterClockwise size={11} weight="bold" />
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
