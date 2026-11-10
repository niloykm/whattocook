"use client";

import React from "react";
import { DecisionMode } from "@/types/culinary";
import { Sparkles, Clock, Utensils, Heart, Flame } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface ModeSwitcherProps {
  currentMode: DecisionMode;
  onSelectMode: (mode: DecisionMode) => void;
}

export default function ModeSwitcher({ currentMode, onSelectMode }: ModeSwitcherProps) {
  const { locale, t } = useLanguage();

  const modes: {
    id: DecisionMode;
    label_en: string;
    label_bn: string;
    icon: React.ReactNode;
    hint_en: string;
    hint_bn: string;
  }[] = [
    {
      id: "pantry-match",
      label_en: "Pantry Match",
      label_bn: "প্যান্ট্রি ম্যাচ",
      icon: <Sparkles size={14} className="text-emerald-600 dark:text-emerald-400" />,
      hint_en: "Cook with what I have",
      hint_bn: "ঘরে যা আছে তা দিয়ে",
    },
    {
      id: "quick-20",
      label_en: "Under 20 Mins",
      label_bn: "২০ মিনিটের কম",
      icon: <Clock size={14} className="text-amber-600 dark:text-amber-400" />,
      hint_en: "Fast weeknight prep",
      hint_bn: "ঝটপট রাতের রান্না",
    },
    {
      id: "one-pot",
      label_en: "One-Pot",
      label_bn: "এক পাত্রে",
      icon: <Utensils size={14} className="text-stone-600 dark:text-stone-400" />,
      hint_en: "Minimal dishes",
      hint_bn: "সহজ পরিচ্ছন্ন রান্না",
    },
    {
      id: "comfort-desi",
      label_en: "Desi Comfort",
      label_bn: "বাঙালিয়ানা",
      icon: <Heart size={14} className="text-orange-600 dark:text-orange-400" />,
      hint_en: "Homestyle classics",
      hint_bn: "চিরায়ত বাংলা স্বাদ",
    },
    {
      id: "high-protein",
      label_en: "High Protein",
      label_bn: "উচ্চ প্রোটিন",
      icon: <Flame size={14} className="text-rose-600 dark:text-rose-400" />,
      hint_en: "Clean fuel & healthy",
      hint_bn: "ফিটনেস ও সুস্বাস্থ্য",
    },
  ];

  return (
    <div className="w-full bg-stone-100 dark:bg-stone-900/90 p-1 rounded-lg border border-stone-200 dark:border-stone-800 flex items-center gap-1 overflow-x-auto scrollbar-hidden">
      {modes.map((mode) => {
        const active = currentMode === mode.id;
        const label = locale === "bn" ? mode.label_bn : mode.label_en;
        const hint = locale === "bn" ? mode.hint_bn : mode.hint_en;

        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => onSelectMode(mode.id)}
            className={`flex-1 min-w-[120px] sm:min-w-0 py-2 px-2.5 rounded-md text-left transition-all duration-150 flex flex-col justify-center ${
              active
                ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs border border-stone-200/80 dark:border-stone-700 font-semibold"
                : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/50 dark:hover:bg-stone-800/50 font-medium"
            }`}
          >
            <div className="flex items-center gap-1.5 leading-none">
              {mode.icon}
              <span className="text-xs truncate">{label}</span>
            </div>
            <span className="text-[10px] text-stone-400 dark:text-stone-500 truncate mt-1">
              {hint}
            </span>
          </button>
        );
      })}
    </div>
  );
}
