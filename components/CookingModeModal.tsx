"use client";

import React, { useState, useEffect } from "react";
import { Recipe, Step } from "@/types/culinary";
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  ChefHat,
  Volume2,
  Utensils,
} from "lucide-react";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { scaleIngredientQuantity } from "@/lib/quantity";

interface CookingModeModalProps {
  recipe: Recipe;
  servings: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function CookingModeModal({
  recipe,
  servings,
  isOpen,
  onClose,
}: CookingModeModalProps) {
  const { locale, t } = useLanguage();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  // Countdown timer state: stepIndex -> seconds remaining
  const [timers, setTimers] = useState<Record<number, number>>({});
  const [runningTimers, setRunningTimers] = useState<Record<number, boolean>>({});
  const [showIngredientsPanel, setShowIngredientsPanel] = useState(false);

  const steps = recipe.steps || [];
  const currentStep = steps[currentStepIndex];
  const scaleRatio = servings / (recipe.servings || 4);

  // Initialize timers based on step timerMinutes
  useEffect(() => {
    const initialTimers: Record<number, number> = {};
    steps.forEach((step, idx) => {
      if (step.timerMinutes) {
        initialTimers[idx] = step.timerMinutes * 60;
      }
    });
    setTimers(initialTimers);
    setRunningTimers({});
  }, [recipe]);

  // Interval for ticking timers
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prev) => {
        let changed = false;
        const next = { ...prev };
        Object.keys(runningTimers).forEach((key) => {
          const idx = Number(key);
          if (runningTimers[idx] && next[idx] > 0) {
            next[idx] -= 1;
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [runningTimers]);

  // Handle keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (currentStepIndex < steps.length - 1) setCurrentStepIndex((prev) => prev + 1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (currentStepIndex > 0) setCurrentStepIndex((prev) => prev - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentStepIndex, steps.length, onClose]);

  if (!isOpen || !currentStep) return null;

  const toggleTimer = (idx: number) => {
    setRunningTimers((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const resetTimer = (idx: number, originalMinutes: number) => {
    setRunningTimers((prev) => ({ ...prev, [idx]: false }));
    setTimers((prev) => ({ ...prev, [idx]: originalMinutes * 60 }));
  };

  const toggleStepCompleted = (idx: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const stepTimerSeconds = timers[currentStepIndex];
  const isTimerRunning = runningTimers[currentStepIndex];
  const isCurrentCompleted = completedSteps[currentStepIndex];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex flex-col text-stone-100 overflow-hidden font-bangla">
      {/* Top Bar */}
      <header className="h-16 px-4 sm:px-8 border-b border-stone-800 flex items-center justify-between shrink-0 bg-stone-900/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-orange-600 flex items-center justify-center text-white">
            <ChefHat size={18} />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-semibold block">
              {t("Hands-Free Cooking Mode", "হ্যান্ডস-ফ্রি কুকিং মোড")}
            </span>
            <h1 className="text-sm sm:text-base font-semibold tracking-tight text-white line-clamp-1">
              {locale === "bn" ? recipe.title_bn : recipe.title_en}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setShowIngredientsPanel(!showIngredientsPanel)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors border ${
              showIngredientsPanel
                ? "bg-stone-800 border-stone-600 text-white"
                : "bg-stone-900/80 border-stone-800 text-stone-400 hover:text-stone-200"
            }`}
          >
            {t("Ingredients", "উপকরণ")} ({recipe.ingredients.length})
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
            title="Exit cooking mode (Esc)"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* Main Workstation Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Step-by-Step Main View Area */}
        <main className="flex-1 flex flex-col justify-between p-4 sm:p-8 md:p-12 max-w-4xl mx-auto w-full overflow-y-auto">
          {/* Progress Indicator */}
          <div className="w-full mb-6">
            <div className="flex items-center justify-between text-xs font-mono text-stone-400 mb-2">
              <span className="uppercase tracking-wider font-semibold">
                {locale === "bn"
                  ? `ধাপ ${toBengaliNumber(currentStepIndex + 1)} / ${toBengaliNumber(steps.length)}`
                  : `Step ${currentStepIndex + 1} of ${steps.length}`}
              </span>
              <span className="tabular-nums">
                {Math.round(((currentStepIndex + 1) / steps.length) * 100)}%
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden flex gap-1">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentStepIndex(i)}
                  className={`flex-1 h-full transition-colors duration-300 rounded-xs ${
                    i === currentStepIndex
                      ? "bg-orange-500"
                      : completedSteps[i]
                      ? "bg-emerald-500"
                      : i < currentStepIndex
                      ? "bg-stone-600"
                      : "bg-stone-800"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Current Step Instruction with Large Kitchen Typography */}
          <div className="my-auto py-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                {t("Step", "ধাপ")} {currentStep.step_number}
              </span>
              {isCurrentCompleted && (
                <span className="px-2 py-0.5 rounded-md text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800 flex items-center gap-1">
                  <Check size={12} />
                  <span>{t("Done", "সম্পন্ন")}</span>
                </span>
              )}
            </div>

            <p
              className={`text-2xl sm:text-3xl md:text-4xl font-semibold leading-relaxed tracking-tight transition-colors ${
                isCurrentCompleted ? "line-through text-stone-500" : "text-stone-100"
              }`}
            >
              {locale === "bn"
                ? currentStep.instruction?.bn || currentStep.instruction_bn
                : currentStep.instruction?.en || currentStep.instruction_en}
            </p>

            {/* Chef Tip if available */}
            {currentStep.tip && (
              <div className="mt-6 p-4 rounded-md bg-stone-900 border border-stone-800 text-stone-300 text-sm leading-relaxed flex items-start gap-3">
                <span className="text-orange-400 font-bold shrink-0">💡 {t("Chef Tip:", "শেফ টিপ:")}</span>
                <span>{locale === "bn" ? currentStep.tip.bn : currentStep.tip.en}</span>
              </div>
            )}

            {/* Built-in Countdown Timer Widget */}
            {currentStep.timerMinutes && (
              <div className="mt-8 p-4 sm:p-5 rounded-lg bg-stone-900 border border-stone-800 max-w-md">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-stone-400 flex items-center gap-1.5 uppercase tracking-wide">
                    <Clock size={14} className="text-amber-400" />
                    <span>{t("Kitchen Countdown Timer", "রান্নার টাইমার")}</span>
                  </span>
                  <span className="text-xs font-mono text-stone-500">
                    {currentStep.timerMinutes}m target
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`text-4xl sm:text-5xl font-mono font-bold tracking-tight tabular-nums ${
                      stepTimerSeconds <= 10 && stepTimerSeconds > 0
                        ? "text-red-400 animate-pulse"
                        : isTimerRunning
                        ? "text-amber-400"
                        : "text-stone-200"
                    }`}
                  >
                    {formatSeconds(stepTimerSeconds)}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleTimer(currentStepIndex)}
                      className={`px-4 py-2.5 rounded-md font-mono text-xs font-bold transition-colors flex items-center gap-1.5 ${
                        isTimerRunning
                          ? "bg-amber-600 hover:bg-amber-500 text-white"
                          : "bg-emerald-600 hover:bg-emerald-500 text-white"
                      }`}
                    >
                      {isTimerRunning ? <Pause size={14} /> : <Play size={14} />}
                      <span>{isTimerRunning ? t("Pause", "থামান") : t("Start", "শুরু")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => resetTimer(currentStepIndex, currentStep.timerMinutes!)}
                      className="p-2.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
                      title="Reset timer"
                    >
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Messy-Kitchen-Hand Large Tap Controls */}
          <div className="pt-6 border-t border-stone-800 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentStepIndex === 0}
              onClick={() => setCurrentStepIndex((prev) => Math.max(0, prev - 1))}
              className="py-3 px-5 rounded-md bg-stone-900 border border-stone-800 hover:bg-stone-800 disabled:opacity-30 disabled:pointer-events-none text-stone-200 text-sm font-semibold flex items-center gap-2 transition-colors active:scale-95"
            >
              <ChevronLeft size={18} />
              <span className="hidden sm:inline">{t("Previous Step", "পূর্ববর্তী ধাপ")}</span>
              <span className="sm:hidden">{t("Prev", "আগে")}</span>
            </button>

            {/* Strike-Through Toggle Checkbox */}
            <button
              type="button"
              onClick={() => toggleStepCompleted(currentStepIndex)}
              className={`py-3 px-6 rounded-md text-sm font-semibold flex items-center gap-2 transition-[transform,background-color] active:scale-95 ${
                isCurrentCompleted
                  ? "bg-emerald-700 text-white ring-2 ring-emerald-500/50"
                  : "bg-stone-800 hover:bg-stone-700 text-stone-200"
              }`}
            >
              <Check size={16} />
              <span>
                {isCurrentCompleted
                  ? t("Step Completed", "ধাপ সম্পন্ন হয়েছে")
                  : t("Mark as Done", "সম্পন্ন চিহ্নিত করুন")}
              </span>
            </button>

            {currentStepIndex < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                className="py-3 px-5 rounded-md bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors active:scale-95 shadow-xs"
              >
                <span className="hidden sm:inline">{t("Next Step", "পরবর্তী ধাপ")}</span>
                <span className="sm:hidden">{t("Next", "পরবর্তী")}</span>
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-6 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors active:scale-95 shadow-xs"
              >
                <Check size={18} />
                <span>{t("Finish Cooking", "রান্না শেষ")}</span>
              </button>
            )}
          </div>
        </main>

        {/* Sliding Ingredients Sidebar for Quick Glances */}
        {showIngredientsPanel && (
          <aside className="w-80 shrink-0 border-l border-stone-800 bg-stone-900/95 p-5 overflow-y-auto hidden md:block">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800 mb-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold">
                {t("Scaled Ingredients", "উপকরণের পরিমাণ")}
              </h3>
              <span className="text-xs font-mono text-orange-400 tabular-nums">
                {servings} {t("servings", "জন")}
              </span>
            </div>

            <div className="space-y-2.5">
              {recipe.ingredients.map((ing, i) => {
                const ingUnit = locale === "bn" ? ing.unit_bn : ing.unit_en;
                const scaledQtyStr = scaleIngredientQuantity(
                  ing.quantity,
                  scaleRatio,
                  ing.unit_en || ingUnit,
                  locale
                );
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-stone-800/60"
                  >
                    <span className="text-stone-300">
                      {locale === "bn" ? ing.name_bn || ing.name.bn : ing.name_en || ing.name.en}
                    </span>
                    <span className="font-mono text-stone-400 tabular-nums font-medium">
                      {scaledQtyStr} {ingUnit}
                    </span>
                  </div>
                );
              })}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
