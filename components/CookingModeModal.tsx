"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { scaleIngredientQuantity } from "@/lib/quantity";
import IngredientImage from "./IngredientImage";
import { MODAL_VARIANTS, getVariants, useSafeReducedMotion } from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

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
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  // Countdown timer state: stepIndex -> seconds remaining
  const [timers, setTimers] = useState<Record<number, number>>({});
  const [runningTimers, setRunningTimers] = useState<Record<number, boolean>>({});
  const [showIngredientsPanel, setShowIngredientsPanel] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();

  const steps = recipe.steps || [];
  const currentStep = steps[currentStepIndex];
  const scaleRatio = servings / (recipe.servings || 4);

  useModalEffects({
    isOpen: isOpen && Boolean(currentStep),
    onClose,
    containerRef: dialogRef,
    lockScroll: true,
    trapFocus: true,
  });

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

  // Handle arrow-key step navigation (Escape handled by useModalEffects)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (currentStepIndex < steps.length - 1) setCurrentStepIndex((prev) => prev + 1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (currentStepIndex > 0) setCurrentStepIndex((prev) => prev - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentStepIndex, steps.length]);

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

  const stepTimerSeconds = timers[currentStepIndex] ?? 0;
  const isTimerRunning = runningTimers[currentStepIndex];
  const isCurrentCompleted = completedSteps[currentStepIndex];

  return (
    <AnimatePresence mode="wait">
      {isOpen && currentStep && (
        <motion.div
          key="cooking-mode-modal"
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Hands-Free Cooking Mode"
          variants={getVariants(MODAL_VARIANTS, reduced)}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[170] bg-stone-950/95 backdrop-blur-md flex flex-col text-stone-100 overflow-hidden"
        >
      {/* Top Bar */}
      <header className="h-16 px-4 sm:px-8 border-b border-stone-800 flex items-center justify-between shrink-0 bg-stone-900/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-orange-600 flex items-center justify-center text-white">
            <ChefHat size={18} />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-semibold block">
              {"Hands-Free Cooking Mode"}
            </span>
            <h1 className="text-sm sm:text-base font-semibold tracking-tight text-white line-clamp-1">
              {recipe.title_en}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setShowIngredientsPanel(!showIngredientsPanel)}
            className={`min-h-[44px] lg:min-h-0 px-3 py-1.5 rounded-md text-xs font-mono font-medium active:scale-[0.97] transition-[transform,opacity] duration-150 border ${
              showIngredientsPanel
                ? "bg-stone-800 border-stone-600 text-white"
                : "bg-stone-900/80 border-stone-800 text-stone-400 hover:text-stone-200"
            }`}
          >
            {"Ingredients"} ({recipe.ingredients.length})
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit cooking mode"
            className="w-11 h-11 lg:w-9 lg:h-9 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center active:scale-[0.97] transition-[transform,opacity] duration-150"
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
                {`Step ${currentStepIndex + 1} of ${steps.length}`}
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
                {"Step"} {currentStep.step_number}
              </span>
              {isCurrentCompleted && (
                <span className="px-2 py-0.5 rounded-md text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800 flex items-center gap-1">
                  <Check size={12} />
                  <span>{"Done"}</span>
                </span>
              )}
            </div>

            <p
              className={`text-2xl sm:text-3xl md:text-4xl font-semibold leading-relaxed tracking-tight transition-colors ${
                isCurrentCompleted ? "line-through text-stone-500" : "text-stone-100"
              }`}
            >
              {currentStep.instruction || currentStep.instruction_en}
            </p>

            {/* Chef Tip if available */}
            {currentStep.tip && (
              <div className="mt-6 p-4 rounded-md bg-stone-900 border border-stone-800 text-stone-300 text-sm leading-relaxed flex items-start gap-3">
                <span className="text-orange-400 font-bold shrink-0">💡 {"Chef Tip:"}</span>
                <span>{currentStep.tip}</span>
              </div>
            )}

            {/* Built-in Countdown Timer Widget */}
            {currentStep.timerMinutes && (
              <div className="mt-8 p-4 sm:p-5 rounded-lg bg-stone-900 border border-stone-800 max-w-md">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-stone-400 flex items-center gap-1.5 uppercase tracking-wide">
                    <Clock size={14} className="text-amber-400" />
                    <span>{"Kitchen Countdown Timer"}</span>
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
                      className={`min-h-[44px] lg:min-h-0 px-4 py-2.5 rounded-md font-mono text-xs font-bold active:scale-95 transition-[transform,opacity] duration-150 flex items-center gap-1.5 ${
                        isTimerRunning
                          ? "bg-amber-600 hover:bg-amber-500 text-white"
                          : "bg-emerald-600 hover:bg-emerald-500 text-white"
                      }`}
                    >
                      {isTimerRunning ? <Pause size={14} /> : <Play size={14} />}
                      <span>{isTimerRunning ? "Pause" : "Start"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => resetTimer(currentStepIndex, currentStep.timerMinutes!)}
                      aria-label="Reset timer"
                      className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-2.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white active:scale-95 transition-[transform,opacity] duration-150"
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
              <span className="hidden sm:inline">{"Previous Step"}</span>
              <span className="sm:hidden">{"Prev"}</span>
            </button>

            {/* Strike-Through Toggle Checkbox */}
            <button
              type="button"
              onClick={() => toggleStepCompleted(currentStepIndex)}
              className={`py-3 px-6 rounded-md text-sm font-semibold flex items-center gap-2 transition-[transform,opacity] active:scale-95 ${
                isCurrentCompleted
                  ? "bg-emerald-700 text-white ring-2 ring-emerald-500/50"
                  : "bg-stone-800 hover:bg-stone-700 text-stone-200"
              }`}
            >
              <Check size={16} />
              <span>
                {isCurrentCompleted
                  ? "Step Completed"
                  : "Mark as Done"}
              </span>
            </button>

            {currentStepIndex < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                className="py-3 px-5 rounded-md bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors active:scale-95 shadow-xs"
              >
                <span className="hidden sm:inline">{"Next Step"}</span>
                <span className="sm:hidden">{"Next"}</span>
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-6 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors active:scale-95 shadow-xs"
              >
                <Check size={18} />
                <span>{"Finish Cooking"}</span>
              </button>
            )}
          </div>
        </main>

        {/* Sliding Ingredients Sidebar for Quick Glances */}
        {showIngredientsPanel && (
          <aside className="w-80 shrink-0 border-l border-stone-800 bg-stone-900/95 p-5 overflow-y-auto hidden md:block">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800 mb-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold">
                {"Scaled Ingredients"}
              </h3>
              <span className="text-xs font-mono text-orange-400 tabular-nums">
                {servings} {"servings"}
              </span>
            </div>

            <div className="space-y-2.5">
              {recipe.ingredients.map((ing, i) => {
                const ingUnit = ing.unit_en;
                const scaledQtyStr = scaleIngredientQuantity(ing.quantity, scaleRatio, ing.unit_en || ingUnit);
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-stone-800/60"
                  >
                    <span className="flex items-center gap-2 min-w-0 text-stone-300">
                      <IngredientImage
                        name={ing.name || ing.name_en}
                        size="sm"
                        className="bg-stone-800 border-stone-700"
                      />
                      <span className="truncate">{ing.name || ing.name_en}</span>
                    </span>
                    <span className="font-mono text-stone-400 tabular-nums font-medium shrink-0">
                      {scaledQtyStr} {ingUnit}
                    </span>
                  </div>
                );
              })}
            </div>
          </aside>
        )}
      </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
