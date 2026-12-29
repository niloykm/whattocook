"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  X,
  CheckCircle2,
  Circle,
  ListTodo,
  ShoppingCart,
  ChevronRight,
  ChevronLeft,
  Trash2,
} from "lucide-react";
import AlertModal from "@/components/AlertModal";
import ConfirmModal from "@/components/ConfirmModal";
import { useActiveUser } from "@/hooks/useActiveUser";
import {
  getActiveCookingProgress,
  updateStepProgress,
  finishCooking,
  deleteCookingProgress,
  updateIngredientProgress,
} from "@/app/actions/user";
import { getAccessToken } from "@/lib/clientAuth";
import {
  BACKDROP_VARIANTS,
  MODAL_VARIANTS,
  INSTANT,
  getVariants,
  useSafeReducedMotion,
} from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

export default function CookingTracker() {
  const { user } = useActiveUser();
  const [isOpen, setIsOpen] = useState(false);
  const [activeRecipes, setActiveRecipes] = useState<any[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showProgress, setShowProgress] = useState(false);
  const [alert, setAlert] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info" as "info" | "success" | "error",
  });
  const [confirm, setConfirm] = useState({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: (() => {}) as () => void,
  });
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();

  useModalEffects({
    isOpen: isOpen && !alert.isOpen && !confirm.isOpen,
    onClose: () => setIsOpen(false),
    containerRef: dialogRef,
    lockScroll: true,
    trapFocus: true,
  });

  // Fetch active cooking progress when user is logged in
  useEffect(() => {
    if (user) {
      refreshProgress();
    } else {
      setActiveRecipes([]);
    }
  }, [user]);

  async function refreshProgress() {
    if (!user) return;
    const token = await getAccessToken();
    const data = token ? await getActiveCookingProgress(token) : [];
    setActiveRecipes(data || []);
    if (data && data.length > 0 && selectedIndex >= data.length) {
      setSelectedIndex(0);
    }
  }

  // Poll for changes or use a custom event? For now periodic refresh or on mount
  useEffect(() => {
    const handleRefresh = () => refreshProgress();
    window.addEventListener("refreshCookingProgress", handleRefresh);
    return () =>
      window.removeEventListener("refreshCookingProgress", handleRefresh);
  }, [user]);

  if (!user || activeRecipes.length === 0) return null;

  const currentRecipe = activeRecipes[selectedIndex];

  return (
    <>
      {/* Floating Tracker Bubble — stacked cleanly above bottom-right ChatBot */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={reduced ? { opacity: 0 } : { scale: 0, opacity: 0 }}
        transition={reduced ? INSTANT : undefined}
        className="fixed bottom-24 right-3 sm:bottom-24 sm:right-6 z-[140] pointer-events-auto"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close cooking tracker" : "Open cooking tracker"}
            aria-expanded={isOpen}
            className="w-12 h-12 sm:w-14 sm:h-14 bg-orange-700 hover:bg-orange-800 text-white rounded-full shadow-xl flex items-center justify-center transition-colors group overflow-hidden border-2 border-white active:scale-95"
          >
            <ChefHat
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-12 scale-110" : ""
              }`}
              size={24}
            />

            {/* Badge for multiple recipes */}
            {activeRecipes.length > 1 && (
              <div className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-stone-900 text-white text-[11px] font-bold flex items-center justify-center border border-white tabular-nums">
                {activeRecipes.length}
              </div>
            )}
          </button>
        </div>
      </motion.div>

      {/* Main Modal */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key="cooking-tracker-backdrop"
            variants={getVariants(BACKDROP_VARIANTS, reduced)}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[160] flex items-end sm:items-center justify-center p-4 sm:p-6 bg-stone-950/50 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Cooking Mode Tracker"
              variants={getVariants(MODAL_VARIANTS, reduced)}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-xl shadow-2xl border border-stone-200 w-full max-w-2xl h-[85vh] sm:h-[75vh] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="p-5 sm:p-6 border-b border-stone-200 bg-stone-50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-orange-50 border border-orange-200 rounded-lg flex items-center justify-center">
                      <ChefHat size={22} className="text-orange-700" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900">
                        Cooking Mode
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-600">
                        Tracking your progress
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close cooking tracker"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-stone-200/70 rounded-lg transition-colors active:scale-95 text-stone-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Recipe Selection (Tabs if multiple) */}
                {activeRecipes.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hidden">
                    {activeRecipes.map((item, idx) => (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setSelectedIndex(idx)}
                        className={`min-h-[44px] lg:min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-[transform,opacity] duration-150 whitespace-nowrap border active:scale-95 ${
                          selectedIndex === idx
                            ? "bg-orange-700 text-white border-orange-700"
                            : "bg-white border-stone-200 text-stone-700 hover:bg-stone-100"
                        }`}
                      >
                        {item.recipe.title_en}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Scroll Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {currentRecipe && (
                  <>
                    {/* Header Summary */}
                    <div className="flex items-start gap-4">
                      <img
                        src={currentRecipe.recipe.image}
                        className="w-24 h-24 rounded-2xl object-cover shadow-sm"
                        alt=""
                      />
                      <div>
                        <h3 className="text-lg font-black text-slate-900">
                          {currentRecipe.recipe.title_en}
                        </h3>
                        <p className="text-sm text-slate-500 capitalize">
                          {currentRecipe.recipe.cuisine} •{" "}
                          {currentRecipe.recipe.category}
                        </p>
                        <div className="flex gap-3 mt-3">
                          <button
                            type="button"
                            onClick={() => setShowProgress(!showProgress)}
                            className="min-h-[44px] lg:min-h-0 text-xs font-bold text-red-600 flex items-center gap-1 hover:underline active:scale-[0.97] transition-transform duration-150"
                          >
                            {showProgress ? (
                              <ShoppingCart size={14} />
                            ) : (
                              <CheckCircle2 size={14} />
                            )}
                            {showProgress ? "View Ingredients" : "View Steps"}
                          </button>
                        </div>
                      </div>
                    </div>

                    {!showProgress ? (
                      /* Ingredients Checklist */
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-stone-900 flex items-center gap-2">
                            <ShoppingCart size={18} className="text-orange-700" />
                            <span>Ingredients Checklist</span>
                          </h4>
                        </div>
                        <div className="grid gap-2">
                          {currentRecipe.recipe.ingredients.map((ing: any) => (
                            <label
                              key={ing.id}
                              className="flex items-center gap-3 p-3.5 bg-white rounded-lg border border-stone-200 hover:border-stone-300 transition-colors cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                className="w-5 h-5 rounded accent-orange-700"
                              />
                              <span className="text-sm font-medium text-stone-800">
                                {ing.quantity} {ing.unit_en}{" "}
                                {ing.ingredient.name_en}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ) : (
                      /* Checklist */
                      <div className="space-y-8">
                        {/* Ingredients Checklist */}
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-bold text-stone-900 flex items-center gap-2">
                              <ShoppingCart
                                size={18}
                                className="text-orange-700"
                              />
                              <span>Ingredients Check</span>
                            </h4>
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-orange-50 text-orange-800 border border-orange-200 tabular-nums">
                              {currentRecipe.ingredientProgress?.filter(
                                (i: any) => i.isHave
                              ).length || 0}{" "}
                              / {currentRecipe.recipe.ingredients.length}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {currentRecipe.recipe.ingredients.map(
                              (item: any) => {
                                const isHave =
                                  currentRecipe.ingredientProgress?.find(
                                    (p: any) =>
                                      p.ingredientId === item.ingredient.id
                                  )?.isHave;
                                return (
                                  <button
                                    type="button"
                                    key={item.ingredient.id}
                                    onClick={async () => {
                                      const token = await getAccessToken();
                                      if (!token) return;
                                      await updateIngredientProgress(
                                        token,
                                        currentRecipe.id,
                                        item.ingredient.id,
                                        !isHave
                                      );
                                      refreshProgress();
                                    }}
                                    className={`flex items-center gap-3 p-3.5 rounded-lg border transition-[transform,opacity] duration-150 text-left active:scale-[0.98] ${
                                      isHave
                                        ? "bg-orange-50 border-orange-200 text-orange-900"
                                        : "bg-white border-stone-200 hover:border-stone-300 text-stone-800"
                                    }`}
                                  >
                                    <div
                                      className={`shrink-0 w-5 h-5 rounded flex items-center justify-center border ${
                                        isHave
                                          ? "bg-orange-700 border-orange-700 text-white"
                                          : "border-stone-300 bg-white"
                                      }`}
                                    >
                                      {isHave && <CheckCircle2 size={13} />}
                                    </div>
                                    <span className="text-xs font-semibold truncate">
                                      {item.ingredient.name_en}
                                    </span>
                                  </button>
                                );
                              }
                            )}
                          </div>
                        </div>

                        {/* Steps Checklist */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-stone-900 flex items-center gap-2">
                              <ListTodo size={18} className="text-orange-700" />
                              <span>Step-by-Step Guide</span>
                            </h4>
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 border border-stone-200 tabular-nums">
                              {
                                currentRecipe.stepProgress.filter(
                                  (s: any) => s.isCompleted
                                ).length
                              }{" "}
                              / {currentRecipe.recipe.steps.length}
                            </span>
                          </div>
                          <div className="space-y-3">
                            {currentRecipe.recipe.steps.map((step: any) => {
                              const isDone = currentRecipe.stepProgress.find(
                                (s: any) => s.stepNumber === step.step_number
                              )?.isCompleted;
                              return (
                                <button
                                  type="button"
                                  key={step.id}
                                  onClick={async () => {
                                    const token = await getAccessToken();
                                    if (!token) return;
                                    await updateStepProgress(
                                      token,
                                      currentRecipe.id,
                                      step.step_number,
                                      !isDone
                                    );
                                    refreshProgress();
                                  }}
                                  className={`w-full text-left p-4 rounded-lg transition-[transform,opacity] duration-150 border active:scale-[0.99] ${
                                    isDone
                                      ? "bg-lime-50/70 border-lime-200 text-stone-700"
                                      : "bg-white border-stone-200 hover:border-stone-300 text-stone-800"
                                  }`}
                                >
                                  <div className="flex gap-3.5 items-start">
                                    <div
                                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs tabular-nums ${
                                        isDone
                                          ? "bg-lime-700 text-white"
                                          : "bg-stone-100 text-stone-700 border border-stone-200"
                                      }`}
                                    >
                                      {isDone ? (
                                        <CheckCircle2 size={15} />
                                      ) : (
                                        step.step_number
                                      )}
                                    </div>
                                    <p
                                      className={`text-sm leading-relaxed ${
                                        isDone ? "line-through opacity-70" : ""
                                      }`}
                                    >
                                      {step.instruction_en}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50 flex items-center gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    setConfirm({
                      isOpen: true,
                      title: "Stop cooking?",
                      message: "Stop cooking this recipe? Your progress will be deleted.",
                      onConfirm: async () => {
                        const token = await getAccessToken();
                        if (!token) return;
                        await deleteCookingProgress(token, currentRecipe.id);
                        refreshProgress();
                        setConfirm((s) => ({ ...s, isOpen: false }));
                      },
                    });
                  }}
                  className="flex-1 min-h-[44px] py-2.5 px-4 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-[transform,opacity] duration-150"
                >
                  <Trash2 size={16} />
                  <span>Stop Cooking</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const token = await getAccessToken();
                    if (!token) return;
                    await finishCooking(token, currentRecipe.id);
                    setAlert({
                      isOpen: true,
                      title: "Well done!",
                      message: "Congratulations on finishing the dish!",
                      type: "success",
                    });
                    refreshProgress();
                  }}
                  className="flex-[2] min-h-[44px] py-2.5 px-4 bg-orange-700 hover:bg-orange-800 text-white rounded-lg font-semibold text-sm active:scale-[0.98] transition-[transform,opacity] duration-150 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} />
                  <span>Complete Dish</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AlertModal
        isOpen={alert.isOpen}
        onClose={() => setAlert((s) => ({ ...s, isOpen: false }))}
        title={alert.title}
        message={alert.message}
        type={alert.type}
      />
      <ConfirmModal
        isOpen={confirm.isOpen}
        title={confirm.title}
        message={confirm.message}
        onConfirm={() => {
          confirm.onConfirm();
        }}
        onCancel={() => setConfirm((s) => ({ ...s, isOpen: false }))}
      />
    </>
  );
}
