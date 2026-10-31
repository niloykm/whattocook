"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChefHat,
  Search,
  ArrowRight,
  ClipboardList,
  Sparkles,
  BookOpen,
  Menu,
  X,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import LanguageToggle from "./LanguageToggle";
import AuthButton from "./AuthButton";

type NavbarProps = {
  locale?: "en" | "bn";
  setLocale?: (l: "en" | "bn") => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  suggestions?: any[];
  showSuggestions?: boolean;
  setShowSuggestions?: (show: boolean) => void;
  handleSearchEnter?: () => void;
  onSelectSuggestion?: (s: any) => void;
  onOpenAIChef?: () => void;
};

export default function Navbar({
  searchQuery = "",
  setSearchQuery = () => {},
  suggestions = [],
  showSuggestions = false,
  setShowSuggestions = () => {},
  handleSearchEnter = () => {},
  onSelectSuggestion = () => {},
  onOpenAIChef,
}: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="h-16 md:h-20 flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 md:gap-2.5 group cursor-pointer"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-tr from-red-600 to-orange-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-red-600/30 group-hover:rotate-12 transition-transform duration-300">
                <ChefHat className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div className="flex items-center leading-tight">
                <span className="text-lg md:text-2xl font-black tracking-tight text-slate-900">
                  whatto<span className="text-red-600">Cook?</span>
                </span>
              </div>
            </Link>
          </div>

          {/* Nav Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 font-bold text-xs md:text-sm">
            <Link
              href="/recipes"
              className="px-3.5 py-2 rounded-xl text-slate-700 hover:text-red-600 hover:bg-red-50/60 transition-colors flex items-center gap-1.5 font-bangla"
            >
              <BookOpen size={16} />
              <span>{t("All Recipes", "সব রেসিপি")}</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                if (onOpenAIChef) {
                  onOpenAIChef();
                } else {
                  window.dispatchEvent(new CustomEvent("wtc_open_ai_chef"));
                }
              }}
              className="px-3.5 py-2 rounded-xl text-orange-600 hover:text-orange-700 hover:bg-orange-50 font-extrabold flex items-center gap-1.5 transition-colors font-bangla"
            >
              <Sparkles size={16} className="text-amber-500 animate-pulse" />
              <span>{t("✨ AI Chef Studio", "✨ এআই শেফ")}</span>
            </button>

            <Link
              href="/request-recipe"
              className="px-3.5 py-2 rounded-xl text-slate-700 hover:text-red-600 hover:bg-red-50/60 transition-colors flex items-center gap-1.5 font-bangla"
            >
              <ClipboardList size={16} />
              <span>{t("Request", "অনুরোধ")}</span>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex relative items-center bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 w-full max-w-xs focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-400 focus-within:bg-white transition-all">
            <Search size={16} className="text-slate-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder={t("Search recipes or ingredients...", "রেসিপি বা উপকরণ খুঁজুন...")}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearchEnter();
                  setShowSuggestions(false);
                }
              }}
              className="flex-1 bg-transparent outline-none text-xs md:text-sm font-semibold text-slate-700 placeholder-slate-400 min-w-0"
            />
            <button
              onClick={handleSearchEnter}
              className="ml-1 p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 active:scale-95 transition-all shadow-xs shrink-0"
              aria-label="Search"
            >
              <ArrowRight size={13} />
            </button>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 max-h-80 overflow-y-auto"
                >
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => onSelectSuggestion(s)}
                      className="w-full px-4 py-2.5 text-left hover:bg-red-50 flex items-center gap-2.5 transition-colors border-b border-slate-50 last:border-0"
                    >
                      <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center text-red-600 shrink-0">
                        <ChefHat size={14} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-slate-900 truncate font-bangla">
                          {locale === "en" ? s.label : s.label_bn || s.label}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">
                          {s.type}
                        </span>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Prominent Instant EN | বাংলা Toggle */}
            <LanguageToggle />

            {/* Auth Button */}
            <div className="hidden sm:flex items-center ml-1">
              <AuthButton inline />
            </div>

            {/* Mobile Search & Menu Toggle Buttons */}
            <div className="flex md:hidden items-center gap-1">
              <button
                onClick={() => {
                  setMobileSearchOpen(!mobileSearchOpen);
                  setMobileMenuOpen(false);
                }}
                className="p-2 hover:bg-slate-100 rounded-xl text-slate-600"
                aria-label="Toggle search"
              >
                <Search size={18} />
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setMobileSearchOpen(false);
                }}
                className="p-2 hover:bg-slate-100 rounded-xl text-slate-700"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Drawer */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-slate-100 py-3"
            >
              <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                <Search size={16} className="text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder={t("Search recipes or ingredients...", "রেসিপি বা উপকরণ খুঁজুন...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearchEnter();
                      setMobileSearchOpen(false);
                    }
                  }}
                  className="flex-1 bg-transparent outline-none text-xs font-semibold text-slate-800 placeholder-slate-400"
                  autoFocus
                />
                <button
                  onClick={() => {
                    handleSearchEnter();
                    setMobileSearchOpen(false);
                  }}
                  className="ml-2 p-1.5 bg-red-600 text-white rounded-lg"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-slate-100 py-3 space-y-2 font-bangla"
            >
              <Link
                href="/recipes"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100"
              >
                <BookOpen size={18} className="text-red-600" />
                <span>{t("All Recipes", "সব রেসিপি")}</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAIChef) {
                    onOpenAIChef();
                  } else {
                    window.dispatchEvent(new CustomEvent("wtc_open_ai_chef"));
                  }
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-orange-600 bg-orange-50/70 hover:bg-orange-100/70 text-left"
              >
                <Sparkles size={18} className="text-amber-500 animate-pulse" />
                <span>{t("✨ AI Chef Studio", "✨ এআই শেফ স্টুডিও")}</span>
              </button>

              <Link
                href="/request-recipe"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100"
              >
                <ClipboardList size={18} className="text-orange-500" />
                <span>{t("Request a Recipe", "রেসিপি অনুরোধ করুন")}</span>
              </Link>

              <div className="pt-2 border-t border-slate-100 px-4">
                <AuthButton inline />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
