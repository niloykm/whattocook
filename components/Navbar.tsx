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
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
  const { locale, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-stone-50/95 dark:bg-stone-950/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/" className="flex items-center gap-2.5 group cursor-pointer">
              <div className="w-8 h-8 rounded-md bg-stone-900 dark:bg-stone-100 flex items-center justify-center text-white dark:text-stone-950 shadow-xs transition-transform group-hover:scale-105">
                <ChefHat className="w-4 h-4 text-orange-500" />
              </div>
              <div className="flex items-center leading-none">
                <span className="text-base sm:text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  whatto<span className="text-orange-600 dark:text-orange-500">Cook</span>
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 font-medium text-xs">
            <Link
              href="/recipes"
              className="px-3 py-1.5 rounded-md text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors flex items-center gap-1.5"
            >
              <BookOpen size={14} />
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
              className="px-3 py-1.5 rounded-md text-stone-700 dark:text-stone-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50/50 dark:hover:bg-stone-800 transition-colors flex items-center gap-1.5"
            >
              <Sparkles size={13} className="text-orange-600 dark:text-orange-400" />
              <span>{t("AI Recipe Studio", "এআই রেসিপি")}</span>
            </button>

            <Link
              href="/request-recipe"
              className="px-3 py-1.5 rounded-md text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors flex items-center gap-1.5"
            >
              <ClipboardList size={14} />
              <span>{t("Request", "অনুরোধ")}</span>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex relative items-center bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-md px-2.5 py-1.5 w-full max-w-xs focus-within:ring-1 focus-within:ring-stone-400 dark:focus-within:ring-stone-600 transition-all">
            <Search size={14} className="text-stone-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder={t("Search by dish or ingredient...", "খাবার বা উপকরণ খুঁজুন...")}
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
              className="flex-1 bg-transparent outline-none text-xs text-stone-800 dark:text-stone-100 placeholder-stone-400 min-w-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-stone-400 hover:text-stone-600 mr-1 text-xs"
              >
                <X size={13} />
              </button>
            )}

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-stone-900 rounded-md shadow-lg border border-stone-200 dark:border-stone-800 overflow-hidden z-50 max-h-72 overflow-y-auto"
                >
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => onSelectSuggestion(s)}
                      className="w-full px-3 py-2 text-left hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center gap-2 transition-colors border-b border-stone-100 dark:border-stone-800 last:border-0"
                    >
                      <ChefHat size={13} className="text-stone-400 shrink-0" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-medium text-stone-900 dark:text-stone-100 truncate">
                          {locale === "en" ? s.label : s.label_bn || s.label}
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
            <LanguageToggle />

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
                className="p-1.5 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md"
                aria-label="Toggle search"
              >
                <Search size={16} />
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setMobileSearchOpen(false);
                }}
                className="p-1.5 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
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
              className="md:hidden border-t border-stone-200 dark:border-stone-800 py-2.5"
            >
              <div className="relative flex items-center bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-md px-2.5 py-1.5">
                <Search size={14} className="text-stone-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder={t("Search recipes or ingredients...", "খাবার বা উপকরণ খুঁজুন...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearchEnter();
                      setMobileSearchOpen(false);
                    }
                  }}
                  className="flex-1 bg-transparent outline-none text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400"
                  autoFocus
                />
                <button
                  onClick={() => {
                    handleSearchEnter();
                    setMobileSearchOpen(false);
                  }}
                  className="ml-1 p-1 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded"
                >
                  <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-stone-200 dark:border-stone-800 py-3 space-y-1 font-bangla"
            >
              <Link
                href="/recipes"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <BookOpen size={15} />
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
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-50/50 dark:hover:bg-stone-800 text-left"
              >
                <Sparkles size={15} />
                <span>{t("✨ AI Recipe Studio", "✨ এআই রেসিপি")}</span>
              </button>

              <Link
                href="/request-recipe"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <ClipboardList size={15} />
                <span>{t("Request a Recipe", "রেসিপি অনুরোধ করুন")}</span>
              </Link>

              <div className="pt-2 border-t border-stone-200 dark:border-stone-800 px-3">
                <AuthButton inline />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
