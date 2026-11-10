"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

type CategoryStats = {
  name: string;
  count: number;
  type: "category" | "foodCategory";
};

type CategoryFiltersProps = {
  locale: "en" | "bn";
  categoryStats: CategoryStats[];
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  showChipCounts?: boolean;
  redirectToAllRecipes?: boolean;
  clearFilters?: () => void;
};

function toBengaliNumber(n: number) {
  const map = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(n)
    .split("")
    .map((d) => map[+d] ?? d)
    .join("");
}

export default function CategoryFilters({
  locale,
  categoryStats,
  selectedCategory,
  setSelectedCategory,
  showChipCounts = true,
  redirectToAllRecipes = false,
  clearFilters,
}: CategoryFiltersProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  // Scroll selected category into view
  useEffect(() => {
    const buttonKey = selectedCategory || "all";
    if (buttonRefs.current[buttonKey]) {
      buttonRefs.current[buttonKey]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [selectedCategory]);

  return (
    <div className="w-full">
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hidden py-1">
        <button
          ref={(el) => {
            buttonRefs.current["all"] = el;
          }}
          onClick={() => {
            if (redirectToAllRecipes) {
              window.location.href = "/recipes";
            } else {
              setSelectedCategory(null);
            }
          }}
          className={`whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-medium transition-colors border ${
            selectedCategory === null
              ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 font-semibold"
              : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          }`}
        >
          {locale === "en" ? "All Recipes" : "সব রেসিপি"}
        </button>

        {categoryStats.map((cat) => {
          const active = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              ref={(el) => {
                buttonRefs.current[cat.name] = el;
              }}
              onClick={() => {
                if (redirectToAllRecipes) {
                  if (selectedCategory === cat.name) {
                    window.location.href = "/recipes";
                  } else {
                    const paramName = cat.type === "foodCategory" ? "foodCategory" : "category";
                    window.location.href = `/recipes?${paramName}=${encodeURIComponent(cat.name)}`;
                  }
                } else {
                  if (selectedCategory === cat.name) {
                    setSelectedCategory(null);
                  } else {
                    setSelectedCategory(cat.name);
                  }
                }
              }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5 border ${
                active
                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 font-semibold"
                  : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 font-medium"
              }`}
            >
              <span>{cat.name}</span>
              {showChipCounts && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    active
                      ? "bg-stone-800 text-stone-200 dark:bg-stone-200 dark:text-stone-800"
                      : "bg-stone-100 dark:bg-stone-800 text-stone-500"
                  }`}
                >
                  {locale === "en" ? cat.count : toBengaliNumber(cat.count)}
                </span>
              )}
            </button>
          );
        })}

        {clearFilters && selectedCategory && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-stone-500 hover:text-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 border border-transparent whitespace-nowrap"
          >
            <X size={12} />
            <span>{locale === "en" ? "Clear" : "মুছুন"}</span>
          </button>
        )}
      </div>
    </div>
  );
}
