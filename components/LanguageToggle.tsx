"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";
import { Globe } from "lucide-react";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={`inline-flex items-center bg-slate-100/90 backdrop-blur-sm p-1 rounded-xl border border-slate-200/80 shadow-sm ${className}`}
      role="group"
      aria-label="Language Selector"
    >
      <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1" />
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 ${
          locale === "en"
            ? "bg-white text-red-600 shadow-sm font-extrabold"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("bn")}
        aria-pressed={locale === "bn"}
        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 font-bangla ${
          locale === "bn"
            ? "bg-white text-red-600 shadow-sm font-extrabold"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        বাংলা
      </button>
    </div>
  );
}
