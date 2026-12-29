"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Search,
  Plus,
  X,
  ChefHat,
  ArrowRight,
  RotateCcw,
  Flame,
  CheckCircle,
} from "lucide-react";
import { matchRecipesByPantry, SEED_RECIPES } from "@/data/recipesData";
import IngredientImage from "./IngredientImage";
import {
  DISCLOSURE_VARIANTS,
  PRESS,
  getVariants,
  useFinePointer,
  useSafeReducedMotion,
} from "@/lib/motion";

interface SmartPantryProps {
  pantry: string[];
  onAdd: (item: string) => void;
  onRemove: (idx: number) => void;
  onClear: () => void;
  onFindRecipes: () => void;
  onOpenAIChef: (ingredients: string[]) => void;
  onSelectRecipe?: (slug: string) => void;
}

const COMMON_PANTRY_CHIPS = [
  { id: "Egg", name: "Egg" },
  { id: "Chicken", name: "Chicken" },
  { id: "Potato", name: "Potato" },
  { id: "Rice", name: "Rice" },
  { id: "Lentils", name: "Dal / Lentils" },
  { id: "Onion", name: "Onion" },
  { id: "Garlic", name: "Garlic" },
  { id: "Tomato", name: "Tomato" },
  { id: "Fish", name: "Fish" },
  { id: "Spinach", name: "Spinach" },
  { id: "Paneer", name: "Paneer / Cheese" },
  { id: "Pasta", name: "Pasta" },
  { id: "Green Chili", name: "Green Chili" },
  { id: "Beef", name: "Beef" },
  { id: "Mushroom", name: "Mushroom" },
];

export default function SmartPantry({
  pantry,
  onAdd,
  onRemove,
  onClear,
  onFindRecipes,
  onOpenAIChef,
  onSelectRecipe,
}: SmartPantryProps) {
  const [typedInput, setTypedInput] = useState("");
  const finePointer = useFinePointer();
  const reduced = useSafeReducedMotion();

  // Live match ranking
  const matches = useMemo(() => {
    return matchRecipesByPantry(pantry, SEED_RECIPES);
  }, [pantry]);

  const handleToggleChip = (chipName: string) => {
    const existingIdx = pantry.findIndex(
      (p) => p.toLowerCase() === chipName.toLowerCase()
    );
    if (existingIdx >= 0) {
      onRemove(existingIdx);
    } else {
      onAdd(chipName);
    }
  };

  const handleAddTyped = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = typedInput.trim();
    if (trimmed && !pantry.map((p) => p.toLowerCase()).includes(trimmed.toLowerCase())) {
      onAdd(trimmed);
      setTypedInput("");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Studio Card Container */}
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-5 sm:p-7 shadow-2xl border border-white/60 relative overflow-hidden">
        {/* Subtle decorative gradient ring */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-44 h-44 bg-gradient-to-br from-red-400/10 via-orange-300/10 to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* Section Heading & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-slate-800">
                {"Smart Pantry Studio"}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
              {"Click what you have in your kitchen or type any ingredient below."}
            </p>
          </div>

          {pantry.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-0 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-xs font-bold active:scale-[0.97] transition-[transform,opacity] duration-150 self-start sm:self-auto"
            >
              <RotateCcw size={12} />
              <span>{"Clear All"}</span>
            </button>
          )}
        </div>

        {/* Common Pantry Chips Grid */}
        <div className="flex flex-wrap gap-2 mb-5">
          {COMMON_PANTRY_CHIPS.map((chip) => {
            const isSelected = pantry.some(
              (p) =>
                p.toLowerCase() === chip.id.toLowerCase() ||
                p.toLowerCase() === chip.name.toLowerCase()
            );

            return (
              <motion.button
                key={chip.id}
                type="button"
                whileHover={finePointer && !reduced ? { scale: 1.04 } : undefined}
                whileTap={reduced ? undefined : { scale: 0.96, transition: PRESS }}
                onClick={() => handleToggleChip(chip.id)}
                className={`group min-h-[44px] lg:min-h-0 px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-[transform,opacity] duration-150 flex items-center gap-1.5 shadow-2xs ${
                  isSelected
                    ? "bg-red-600 text-white shadow-md shadow-red-600/30 ring-2 ring-red-500/30"
                    : "bg-slate-50 hover:bg-white text-slate-700 border border-slate-200/90 hover:border-red-300 hover:shadow-sm"
                }`}
              >
                <IngredientImage name={chip.id} size="xs" alt={chip.name} className="rounded-full" />
                <span>
                  {chip.name}
                </span>
                {isSelected ? (
                  <CheckCircle size={14} className="text-white ml-0.5" />
                ) : (
                  <Plus size={12} className="text-slate-400 group-hover:text-red-500 ml-0.5" />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Custom Ingredient Input Bar */}
        <form onSubmit={handleAddTyped} className="relative mb-5">
          <div className="relative flex items-center bg-slate-50/80 border border-slate-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-400 focus-within:bg-white transition-[transform,opacity] duration-150 shadow-inner">
            <Search size={18} className="text-slate-400 mr-3 shrink-0" />
            <input
              type="text"
              placeholder={"Type any ingredient (e.g. Ginger, Soy Sauce, Milk, Mustard Oil)..."}
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!typedInput.trim()}
              className="ml-2 min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 px-3.5 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-200 text-white rounded-xl text-xs font-bold transition-[transform,opacity] duration-150 shrink-0 active:scale-95 shadow-sm"
            >
              {"Add"}
            </button>
          </div>
        </form>

        {/* Selected Ingredients Ribbon */}
        <AnimatePresence mode="wait">
          {pantry.length > 0 && (
            <motion.div
              key="pantry-ribbon"
              variants={getVariants(DISCLOSURE_VARIANTS, reduced)}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mb-5 p-3.5 bg-gradient-to-r from-red-50/70 to-orange-50/70 rounded-2xl border border-red-100 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold text-red-950 uppercase tracking-wide">
                  {"Your Pantry Box"} ({pantry.length})
                </span>
                <span className="text-red-600 font-bold">
                  {matches.length} {"Recipes Matched"}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {pantry.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white text-slate-800 border border-red-200/60 text-xs font-bold shadow-2xs"
                  >
                    <IngredientImage name={item} size="xs" className="rounded-full" />
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() => onRemove(idx)}
                      aria-label={`Remove ${item}`}
                      className="relative before:absolute before:-inset-3 lg:before:hidden text-slate-400 hover:text-red-600 active:scale-[0.97] transition-transform duration-150"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Real-time Match Highlights & AI Generator CTA */}
        {pantry.length > 0 && (
          <div className="space-y-4 pt-1">
            {/* Top 3 Live Match Previews */}
            {matches.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                  <span>{"Instant Recipe Matches"}</span>
                  <span className="text-slate-400 text-[11px] font-medium">
                    {"Sorted by match %"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {matches.slice(0, 3).map((match) => {
                    const percentInt = Math.round(match.matchPercent * 100);
                    const isPerfect = percentInt === 100;
                    const r = match.recipe;
                    const title = r.title;

                    return (
                      <div
                        key={r.id}
                        onClick={() => onSelectRecipe && onSelectRecipe(r.slug)}
                        className="p-3.5 rounded-2xl bg-slate-50 hover:bg-red-50/50 border border-slate-200/80 hover:border-red-300 active:scale-[0.98] transition-[transform,opacity] duration-150 cursor-pointer group flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1.5 mb-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                                isPerfect
                                  ? "bg-emerald-600 text-white"
                                  : "bg-orange-100 text-orange-800"
                              }`}
                            >
                              {`${percentInt}% Match`}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {`${match.matchedCount}/${match.totalIngredients} items`}
                            </span>
                          </div>

                          <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm line-clamp-1 group-hover:text-red-600 transition-colors">
                            {title}
                          </h4>

                          {/* Missing substitution preview */}
                          {match.missingIngredients.length > 0 && (
                            <p className="text-[11px] text-slate-500 mt-1 line-clamp-1 ">
                              <span className="font-bold text-slate-600">
                                {"Missing"}:
                              </span>{" "}
                              {match.missingIngredients[0].name}
                              {match.missingSubstitutions.length > 0 && (
                                <span className="text-orange-600 font-medium">
                                  {" "}
                                  ({"Sub"}: {match.missingSubstitutions[0].substitute})
                                </span>
                              )}
                            </p>
                          )}
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-red-600">
                          <span>{"Cook this recipe"}</span>
                          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Two Main Dual Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={onFindRecipes}
                className="py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-xl transition-[transform,opacity] duration-150 flex items-center justify-center gap-2 active:scale-95"
              >
                <Search size={16} />
                <span>
                  {`Explore All ${matches.length} Matching Recipes`}
                </span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => onOpenAIChef(pantry)}
                className="py-3.5 px-5 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-red-600/30 hover:shadow-xl transition-[transform,opacity] duration-150 flex items-center justify-center gap-2 active:scale-95"
              >
                <Sparkles size={16} className="text-yellow-200 animate-pulse" />
                <span>
                  {"✨ Ask AI Chef to Invent a Recipe"}
                </span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
