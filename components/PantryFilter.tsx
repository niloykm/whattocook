"use client";

import React, { useState } from "react";
import { FEATURED_PANTRY_CATEGORIES, PantryCategoryGroup } from "@/data/recipes";
import { Check, Plus, X, RotateCcw, Search, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";

interface PantryFilterProps {
  selectedPantry: string[];
  onToggleIngredient: (ingredient: string) => void;
  onClearPantry: () => void;
  matchCount?: number;
}

export default function PantryFilter({
  selectedPantry,
  onToggleIngredient,
  onClearPantry,
  matchCount,
}: PantryFilterProps) {
  const { locale, t } = useLanguage();
  const [customInput, setCustomInput] = useState("");
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const toggleCategoryCollapse = (category: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    onToggleIngredient(trimmed);
    setCustomInput("");
  };

  const isSelected = (id: string, name_en: string) => {
    const lowerSelected = selectedPantry.map((s) => s.toLowerCase());
    return lowerSelected.includes(id.toLowerCase()) || lowerSelected.includes(name_en.toLowerCase());
  };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg p-4 sm:p-5 shadow-xs">
      {/* Header and Match Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <h2 className="text-sm font-semibold tracking-tight text-stone-900 dark:text-stone-100 uppercase">
              {t("What's in Your Kitchen?", "আপনার রান্নাঘরে কী আছে?")}
            </h2>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            {t(
              "Tap items you have on hand to instantly rank cookable meals",
              "হাতে থাকা উপকরণগুলোতে ট্যাপ করে তাৎক্ষণিক রান্নাযোগ্য খাবার খুঁজুন"
            )}
          </p>
        </div>

        {selectedPantry.length > 0 && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {matchCount !== undefined && (
              <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 tabular-nums">
                {locale === "bn"
                  ? `${toBengaliNumber(matchCount)}টি রেসিপি তৈরি সম্ভব`
                  : `${matchCount} meals cookable`}
              </span>
            )}
            <button
              onClick={onClearPantry}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors"
              title="Reset selected ingredients"
            >
              <RotateCcw size={12} />
              <span>{t("Reset", "মুছুন")}</span>
            </button>
          </div>
        )}
      </div>

      {/* Selected Items Summary Strip */}
      {selectedPantry.length > 0 && (
        <div className="py-3 border-b border-stone-200 dark:border-stone-800 flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 mr-1">
            {t("Selected:", "বাছাইকৃত:")}
          </span>
          {selectedPantry.map((item) => (
            <button
              key={item}
              onClick={() => onToggleIngredient(item)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 hover:bg-stone-800 transition-colors"
            >
              <span>{item}</span>
              <X size={11} className="opacity-70 hover:opacity-100" />
            </button>
          ))}
        </div>
      )}

      {/* Categorized Ingredient Pills */}
      <div className="space-y-4 pt-3.5">
        {FEATURED_PANTRY_CATEGORIES.map((catGroup) => {
          const isCollapsed = collapsedCategories[catGroup.category];
          const selectedInCat = catGroup.items.filter((item) =>
            isSelected(item.id, item.name_en)
          ).length;

          return (
            <div key={catGroup.category} className="space-y-2">
              <button
                type="button"
                onClick={() => toggleCategoryCollapse(catGroup.category)}
                className="w-full flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-stone-700 dark:text-stone-300 group-hover:text-stone-900 dark:group-hover:text-stone-100">
                    {locale === "bn" ? catGroup.category_bn : catGroup.category}
                  </span>
                  {selectedInCat > 0 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-medium">
                      {selectedInCat}
                    </span>
                  )}
                </div>
                <span className="text-stone-400 group-hover:text-stone-600">
                  {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                </span>
              </button>

              {!isCollapsed && (
                <div className="flex flex-wrap gap-1.5">
                  {catGroup.items.map((item) => {
                    const active = isSelected(item.id, item.name_en);
                    const displayName = locale === "bn" ? item.name_bn : item.name_en;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleIngredient(item.name_en)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-150 active:scale-95 ${
                          active
                            ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-xs ring-1 ring-stone-900 dark:ring-stone-100"
                            : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 border border-stone-200/60 dark:border-stone-700/60"
                        }`}
                      >
                        <span className="text-xs select-none">{item.icon}</span>
                        <span>{displayName}</span>
                        {active && <Check size={12} className="ml-0.5 text-emerald-400 dark:text-emerald-600" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Custom Ingredient Input */}
      <form onSubmit={handleAddCustom} className="mt-4 pt-3.5 border-t border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
            />
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder={t("Add any other ingredient (e.g. Ginger)...", "অন্য কোনো উপকরণ যোগ করুন...")}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400"
            />
          </div>
          <button
            type="submit"
            disabled={!customInput.trim()}
            className="px-2.5 py-1.5 text-xs font-medium bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900 rounded-md hover:bg-stone-900 dark:hover:bg-white disabled:opacity-40 disabled:pointer-events-none transition-colors shrink-0 flex items-center gap-1"
          >
            <Plus size={13} />
            <span>{t("Add", "যোগ")}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
