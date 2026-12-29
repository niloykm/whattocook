"use client";

import React, { useState, useEffect, useRef } from "react";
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
import { GeneratedRecipe } from "@/lib/aiChefEngine";
import { scaleIngredientQuantity } from "@/lib/quantity";
import IngredientImage from "./IngredientImage";
import {
  BACKDROP_VARIANTS,
  MODAL_VARIANTS,
  ENTRANCE,
  INSTANT,
  getVariants,
  useSafeReducedMotion,
} from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

const QUICK_ADD_INGREDIENTS = [
  "Egg",
  "Chicken",
  "Potato",
  "Rice",
  "Lentils",
  "Onion",
  "Garlic",
  "Tomato",
  "Fish",
  "Spinach",
  "Paneer",
  "Mustard Oil",
];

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();

  // Pre-sync selected pantry ingredients whenever modal opens or changes
  useEffect(() => {
    if (isOpen && initialIngredients.length > 0) {
      setIngredients(initialIngredients);
    }
  }, [isOpen, initialIngredients]);

  useModalEffects({
    isOpen,
    onClose,
    containerRef: dialogRef,
    lockScroll: true,
    trapFocus: true,
  });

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
          servings: targetServings,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.recipe) {
        throw new Error(
          data?.error ||
            "Could not generate a recipe right now. Please try again."
        );
      }
      setRecipe(data.recipe);
      setEngineUsed(data.engine || null);
      if (data.recipe.servings) setTargetServings(data.recipe.servings);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Network error while generating recipe."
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
    const text = `${recipe.title || recipe.title_en} (${targetServings} servings)\n\nIngredients:\n${recipe.ingredients
      .map((i) => {
        const u = i.unit;
        const q = scaleIngredientQuantity(i.quantity, scaleRatio, u);
        return `• ${q} ${u} ${i.name}`;
      })
      .join("\n")}\n\nSteps:\n${recipe.steps
      .map((s) => `${s.step_number}. ${s.instruction}`)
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
    { id: "High Protein", label: "High Protein", Icon: Flame },
    { id: "Quick < 20m", label: "Quick < 20m", Icon: Lightning },
    { id: "Deshi Comfort", label: "Deshi Comfort", Icon: CookingPot },
    { id: "Budget Friendly", label: "Budget", Icon: Wallet },
    { id: "Low Carb", label: "Low Carb", Icon: Leaf },
    { id: "Vegetarian", label: "Vegetarian", Icon: Leaf },
  ];

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="ai-chef-backdrop"
          variants={getVariants(BACKDROP_VARIANTS, reduced)}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#14110F]/70 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-chef-dialog-title"
            variants={getVariants(MODAL_VARIANTS, reduced)}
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
                aria-label={"Close AI Chef Studio"}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-[#2B2420] hover:bg-[#3A312B] flex items-center justify-center text-[#F5EFE8] active:scale-[0.97] transition-[transform,opacity] duration-150"
              >
                <X size={18} weight="bold" />
              </button>
              <div className="flex items-center gap-3.5 pr-12">
                <div className="w-11 h-11 rounded-2xl bg-[var(--color-terracotta)]/25 border border-[var(--color-terracotta)]/50 flex items-center justify-center shrink-0">
                  <Sparkle size={22} weight="duotone" className="text-[#F09368]" />
                </div>
                <div>
                  <h2 id="ai-chef-dialog-title" className="font-display text-xl sm:text-2xl font-semibold">
                    {"AI Chef Studio"}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#C4B9AB] mt-0.5 max-w-[60ch]">
                    {"Synced with your pantry items — generate a practical recipe with timers and macros."}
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
                    <span>{"Ingredients on Hand"}</span>
                    <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">
                      ({ingredients.length})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-[var(--color-ink-muted)]">{"Servings:"}</span>
                    {[2, 4, 6].map((srv) => (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => setTargetServings(srv)}
                        className={`min-w-[44px] min-h-[44px] lg:min-w-[34px] lg:min-h-[32px] px-2.5 rounded-full font-mono text-xs font-semibold tabular-nums border active:scale-[0.97] transition-[transform,opacity] duration-150 ${
                          targetServings === srv
                            ? "bg-[var(--color-ink)] text-[var(--color-surface)] border-[var(--color-ink)]"
                            : "bg-[var(--color-surface)] text-[var(--color-ink-soft)] border-[var(--color-border)]"
                        }`}
                      >
                        {srv}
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
                      className="relative before:absolute before:-inset-x-1 before:-inset-y-1.5 lg:before:hidden inline-flex items-center gap-1.5 min-h-[34px] pl-1 pr-2.5 py-0.5 rounded-full bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-terracotta-text)] hover:opacity-85 active:scale-[0.97] transition-[transform,opacity] duration-150"
                    >
                      <IngredientImage name={ing} size="xs" className="rounded-full border-transparent" />
                      <span>{ing}</span>
                      <X size={12} weight="bold" />
                    </button>
                  ))}

                  <div className="inline-flex items-center bg-[var(--color-surface)] border border-dashed border-[var(--color-border-strong)] rounded-full pl-3 pr-1 py-0.5 focus-within:border-[var(--color-terracotta)]">
                    <label htmlFor="ai-chef-add-ing" className="sr-only">
                      {"Add ingredient"}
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
                      placeholder={"+ Add item..."}
                      className="bg-transparent outline-none text-xs w-28 sm:w-36 text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
                    />
                    <button
                      type="button"
                      onClick={() => addIngredient(newIngredient)}
                      aria-label={"Add ingredient"}
                      className="min-w-[44px] min-h-[44px] lg:min-w-[28px] lg:min-h-[28px] flex items-center justify-center rounded-full text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] active:scale-[0.97] transition-[transform,opacity] duration-150"
                    >
                      <Plus size={14} weight="bold" />
                    </button>
                  </div>
                </div>

                {/* Quick-add Ingredient Suggestions */}
                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[var(--color-ink-muted)] block">
                    Quick Add
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_ADD_INGREDIENTS.filter(
                      (item) => !ingredients.some((i) => i.toLowerCase() === item.toLowerCase())
                    ).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => addIngredient(item)}
                        className="relative before:absolute before:-inset-x-1 before:-inset-y-1.5 lg:before:hidden inline-flex items-center gap-1.5 min-h-[32px] pl-1 pr-2.5 py-0.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] text-xs font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] active:scale-[0.97] transition-[transform,opacity] duration-150"
                      >
                        <IngredientImage name={item} size="xs" className="rounded-full" />
                        <span>{item}</span>
                        <Plus size={11} weight="bold" />
                      </button>
                    ))}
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
                        className={`min-h-[48px] px-2.5 py-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 active:scale-[0.97] transition-[transform,opacity] duration-150 ${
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
                      <span>{"Crafting your recipe..."}</span>
                    </>
                  ) : (
                    <>
                      <Sparkle size={17} weight="duotone" />
                      <span>{"Generate Custom Recipe"}</span>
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
                    className="btn-b4 min-h-[44px] lg:min-h-[38px] px-4 py-1.5 text-xs"
                  >
                    {"Retry"}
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
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduced ? INSTANT : ENTRANCE}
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
                          className="min-h-[44px] lg:min-h-[34px] px-3 rounded-full bg-[#2B2420] hover:bg-[#3A312B] text-[#F5EFE8] text-xs font-medium inline-flex items-center gap-1.5 active:scale-[0.97] transition-[transform,opacity] duration-150"
                        >
                          {copied ? <Check size={13} weight="bold" /> : <Copy size={13} />}
                          <span>{copied ? "Copied" : "Copy"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleSave}
                          className="min-h-[44px] lg:min-h-[34px] px-3 rounded-full bg-[var(--color-terracotta)] hover:bg-[var(--color-terracotta-hover)] text-white text-xs font-semibold inline-flex items-center gap-1.5 active:scale-[0.97] transition-[transform,opacity] duration-150"
                        >
                          <BookmarkSimple size={13} weight={saved ? "fill" : "regular"} />
                          <span>{saved ? "Saved" : "Save"}</span>
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-semibold">
                      {recipe.title || recipe.title_en}
                    </h3>
                    <p className="text-sm text-[#C4B9AB] max-w-[60ch]">
                      {recipe.tagline}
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
                        {"Ingredients"}
                      </h4>
                      <ul className="space-y-1.5">
                        {recipe.ingredients.map((i, idx) => {
                          const u = i.unit;
                          const q = scaleIngredientQuantity(i.quantity, scaleRatio, u);
                          return (
                            <li
                              key={idx}
                              className="px-3 py-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between gap-2 text-xs"
                            >
                              <span className="flex items-center gap-2 min-w-0 font-medium text-[var(--color-ink)]">
                                <IngredientImage name={i.name} size="sm" />
                                <span className="truncate">{i.name}</span>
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
                            <span>{"Smart Swaps"}</span>
                          </div>
                          {recipe.substitutions.map((s, si) => (
                            <p key={si}>
                              <strong>{s.ingredient}:</strong>{" "}
                              {s.substitute}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-7 space-y-3">
                      <h4 className="font-display text-base font-semibold text-[var(--color-ink)] flex items-center gap-2">
                        <CheckCircle size={17} weight="duotone" className="text-[var(--color-coriander-text)]" />
                        <span>{"Steps & Timers"}</span>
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
                                  aria-label={`Mark step ${st.step_number} done`}
                                  onClick={() =>
                                    setCheckedSteps((p) => ({
                                      ...p,
                                      [st.step_number]: !p[st.step_number],
                                    }))
                                  }
                                  className={`relative before:absolute before:-inset-2.5 lg:before:hidden w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 active:scale-[0.95] transition-transform duration-150 ${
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
                                    {st.instruction}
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
                                          className="min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 px-2.5 py-0.5 rounded-full bg-[var(--color-terracotta)] text-white text-[11px] font-semibold active:scale-[0.97] transition-[transform,opacity] duration-150"
                                        >
                                          {"Start"}
                                        </button>
                                      ) : (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setTimerRunning((p) => ({ ...p, [st.step_number]: !p[st.step_number] }))
                                            }
                                            className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-1 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-ink)] active:scale-[0.97] transition-[transform,opacity] duration-150"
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
                                            className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-1 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-ink)] active:scale-[0.97] transition-[transform,opacity] duration-150"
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
