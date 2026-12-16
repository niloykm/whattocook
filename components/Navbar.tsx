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
          <div className="hidden md:flex relative items-center bg-white border border-stone-200 rounded-md px-2.5 py-1.5 w-full max-w-xs focus-within:ring-2 focus-within:ring-orange-700/30 focus-within:border-orange-700 transition-colors">
            <Search size={14} className="text-stone-500 mr-2 shrink-0" />
            <label htmlFor="navbar-desktop-search" className="sr-only">
              {t("Search by dish or ingredient", "খাবার বা উপকরণ খুঁজুন")}
            </label>
            <input
              id="navbar-desktop-search"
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
              className="flex-1 bg-transparent outline-none text-xs text-stone-900 placeholder-stone-500 min-w-0"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label={t("Clear search", "অনুসন্ধান মুছুন")}
                onClick={() => setSearchQuery("")}
                className="p-1 text-stone-500 hover:text-stone-800 mr-0.5 rounded transition-colors"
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
                type="button"
                onClick={() => {
                  setMobileSearchOpen(!mobileSearchOpen);
                  setMobileMenuOpen(false);
                }}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-700 hover:bg-stone-100 rounded-md transition-colors"
                aria-label={t("Toggle search", "অনুসন্ধান খুলুন")}
                aria-expanded={mobileSearchOpen}
              >
                <Search size={18} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setMobileSearchOpen(false);
                }}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-700 hover:bg-stone-100 rounded-md transition-colors"
                aria-label={t("Toggle menu", "মেনু খুলুন")}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Drawer (GPU transform/opacity only) */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="md:hidden border-t border-stone-200 py-2.5"
            >
              <div className="relative flex items-center bg-white border border-stone-200 rounded-md px-2.5 py-1.5">
                <Search size={14} className="text-stone-500 mr-2 shrink-0" />
                <label htmlFor="navbar-mobile-search" className="sr-only">
                  {t("Search recipes or ingredients", "খাবার বা উপকরণ খুঁজুন")}
                </label>
                <input
                  id="navbar-mobile-search"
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
                  className="flex-1 bg-transparent outline-none text-xs text-stone-900 placeholder-stone-500"
                  autoFocus
                />
                <button
                  type="button"
                  aria-label={t("Submit search", "অনুসন্ধান জমা দিন")}
                  onClick={() => {
                    handleSearchEnter();
                    setMobileSearchOpen(false);
                  }}
                  className="ml-1 min-w-[36px] min-h-[36px] flex items-center justify-center bg-stone-900 text-white rounded transition-colors"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer (GPU transform/opacity only) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className={`md:hidden border-t border-stone-200 py-3 space-y-1 ${
                locale === "bn" ? "font-bangla" : ""
              }`}
            >
              <Link
                href="/recipes"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] px-3 py-2 rounded-md text-xs font-medium text-stone-800 hover:bg-stone-100 transition-colors"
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
                className="w-full flex items-center gap-2.5 min-h-[44px] px-3 py-2 rounded-md text-xs font-semibold text-orange-700 hover:bg-orange-50 text-left transition-colors"
              >
                <Sparkles size={15} />
                <span>{t("AI Recipe Studio", "এআই রেসিপি স্টুডিও")}</span>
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
