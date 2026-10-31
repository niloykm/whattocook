"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChefHat, Sparkles, Zap, Globe } from "lucide-react";
import SmartPantry from "./SmartPantry";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";

interface HeroProps {
  pantry: string[];
  onAdd: (s: string) => void;
  onRemove: (i: number) => void;
  onClear?: () => void;
  onFind: () => void;
  onOpenAIChef?: (ingredients: string[]) => void;
  onSelectRecipe?: (slug: string) => void;
  totalRecipes?: number;
  locale?: "en" | "bn";
}

export default function Hero({
  pantry,
  onAdd,
  onRemove,
  onClear = () => {},
  onFind,
  onOpenAIChef = () => {},
  onSelectRecipe,
  totalRecipes = 20,
}: HeroProps) {
  const { locale, t } = useLanguage();

  return (
    <section className="relative py-8 sm:py-12 md:py-16">
      {/* Dynamic Background Blurs */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-8%] w-[40%] h-[40%] bg-red-100/50 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            rotate: [0, -60, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-8%] w-[40%] h-[40%] bg-orange-100/50 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Feature Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-4 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm">
            <Sparkles className="w-4 h-4 text-orange-500 animate-spin" />
            <span className="text-xs sm:text-sm font-extrabold text-slate-800 tracking-wide font-bangla">
              {t(
                "✨ AI-Powered Bilingual Recipe Discovery & Smart Pantry",
                "✨ এআই-চালিত দ্বিভাষিক রেসিপি ও স্মার্ট প্যান্ট্রি আবিষ্কারক"
              )}
            </span>
          </div>
        </motion.div>

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-4 sm:mb-6"
        >
          {/* Chef Hat Icon */}
          <motion.div
            animate={{
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block mb-3 sm:mb-4"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-tr from-red-600 via-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-xl shadow-red-500/25 ring-4 ring-white">
              <ChefHat className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] font-bangla">
            <span className="text-slate-900">
              {locale === "en" ? "whatto" : "আজ কী "}
            </span>
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-600 bg-clip-text text-transparent">
              {locale === "en" ? "Cook?" : "রান্না করবেন?"}
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed mt-3 sm:mt-4 font-bangla">
            {t(
              "Stop wondering what to make. Select what's in your fridge, match curated dishes by percentage, or let our AI Chef invent custom meals with nutrition macros instantly.",
              "ঘরে যা আছে তা বেছে নিন, শতভাগ মিলে যাওয়া রেসিপি খুঁজুন অথবা এআই শেফ দিয়ে তাৎক্ষণিক পুষ্টির হিসাবসহ সম্পূর্ণ নতুন রেসিপি তৈরি করুন।"
            )}
          </p>
        </motion.div>

        {/* Interactive Smart Pantry Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 sm:mt-8"
        >
          <SmartPantry
            pantry={pantry}
            onAdd={onAdd}
            onRemove={onRemove}
            onClear={onClear}
            onFindRecipes={onFind}
            onOpenAIChef={onOpenAIChef}
            onSelectRecipe={onSelectRecipe}
          />
        </motion.div>

        {/* Feature Capability Badges - Fixes "3 Recipes" Giveaway! */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 mt-6 sm:mt-8 text-xs sm:text-sm text-slate-600 font-bold px-2"
        >
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-slate-200/80 shadow-xs">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            <span>
              {locale === "bn"
                ? `${toBengaliNumber(20)}+ কিউরেটেড ও ∞ এআই রেসিপি`
                : "20+ Curated & ∞ AI Recipes"}
            </span>
          </div>

          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-slate-200/80 shadow-xs">
            <Zap className="w-3.5 h-3.5 text-orange-500" />
            <span>{t("Pantry Match % Scoring", "প্যান্ট্রি ম্যাচিং স্কোরিং")}</span>
          </div>

          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-slate-200/80 shadow-xs">
            <Globe className="w-3.5 h-3.5 text-blue-500" />
            <span className="font-bangla">
              {t("EN | বাংলা Bilingual Engine", "ইংরেজি ও বাংলা ইঞ্জিন")}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
