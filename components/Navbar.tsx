"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Sparkle,
  NotePencil,
  MagnifyingGlass,
  ArrowRight,
  List,
  X,
  CookingPot,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import AuthButton from "./AuthButton";
import WhatToCookLogo from "./WhatToCookLogo";
import AIChefModal from "./AIChefModal";
import { RECIPES } from "@/data/recipes";
import {
  DRAWER_TOP_VARIANTS,
  INSTANT,
  MICRO,
  getVariants,
  useSafeReducedMotion,
} from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

type SuggestionItem = {
  label: string;
  label_bn?: string;
  slug: string;
  cuisine?: string;
  type?: string;
};

type NavbarProps = {
  locale?: "en" | "bn";
  setLocale?: (l: "en" | "bn") => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  suggestions?: SuggestionItem[];
  showSuggestions?: boolean;
  setShowSuggestions?: (show: boolean) => void;
  handleSearchEnter?: () => void;
  onSelectSuggestion?: (s: SuggestionItem) => void;
  onOpenAIChef?: () => void;
};

export default function Navbar({
  searchQuery: controlledQuery,
  setSearchQuery: setControlledQuery,
  suggestions: controlledSuggestions,
  showSuggestions: controlledShow,
  setShowSuggestions: setControlledShow,
  handleSearchEnter: controlledEnter,
  onSelectSuggestion: controlledSelect,
  onOpenAIChef,
}: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useSafeReducedMotion();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState("");
  const [localShowSuggestions, setLocalShowSuggestions] = useState(false);
  const [internalAIChefOpen, setInternalAIChefOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);

  useModalEffects({
    isOpen: mobileMenuOpen || mobileSearchOpen,
    onClose: () => {
      setMobileMenuOpen(false);
      setMobileSearchOpen(false);
    },
    containerRef: mobileDrawerRef,
    lockScroll: true,
    trapFocus: false,
  });

  const isControlled = controlledQuery !== undefined && setControlledQuery !== undefined;
  const searchQuery = isControlled ? controlledQuery : localQuery;
  const setSearchQuery = isControlled ? setControlledQuery : setLocalQuery;
  const showSuggestions = controlledShow !== undefined ? controlledShow : localShowSuggestions;
  const setShowSuggestions =
    setControlledShow !== undefined ? setControlledShow : setLocalShowSuggestions;

  // Built-in instant search across all 230+ verified recipes when uncontrolled
  const localSuggestions = useMemo<SuggestionItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return RECIPES.filter(
      (r) =>
        r.title_en.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.tags.some((tag) => tag.toLowerCase().includes(q))
    )
      .slice(0, 6)
      .map((r) => ({
        label: r.title_en,
        slug: r.slug,
        cuisine: r.cuisine,
        type: "recipe",
      }));
  }, [searchQuery]);

  const suggestions =
    controlledSuggestions && controlledSuggestions.length > 0
      ? controlledSuggestions
      : localSuggestions;

  // Cmd+K / Ctrl+K focuses search bar; Esc closes dropdowns
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (window.innerWidth < 768) {
          setMobileSearchOpen(true);
          setMobileMenuOpen(false);
        } else {
          searchInputRef.current?.focus();
          setShowSuggestions(true);
        }
      } else if (e.key === "Escape") {
        setShowSuggestions(false);
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setShowSuggestions]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [setShowSuggestions]);

  // Global custom event listener for AI Chef fallback host
  useEffect(() => {
    if (onOpenAIChef) return;
    const openHandler = () => setInternalAIChefOpen(true);
    window.addEventListener("wtc_open_ai_chef", openHandler);
    return () => window.removeEventListener("wtc_open_ai_chef", openHandler);
  }, [onOpenAIChef]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    setShowSuggestions(false);
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior });
      return;
    }
    // Navigating to / from another route: reset scroll smoothly once mounted
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior });
    }, 60);
  };

  const triggerSearchEnter = () => {
    if (controlledEnter) {
      controlledEnter();
      return;
    }
    const q = searchQuery.trim();
    if (q) {
      router.push(`/recipes?search=${encodeURIComponent(q)}`);
    } else {
      router.push("/recipes");
    }
  };

  const handleSelect = (s: SuggestionItem) => {
    setShowSuggestions(false);
    setMobileSearchOpen(false);
    if (controlledSelect) {
      controlledSelect(s);
      return;
    }
    router.push(`/recipes/${s.slug}`);
  };

  const handleOpenAI = () => {
    setMobileMenuOpen(false);
    if (onOpenAIChef) {
      onOpenAIChef();
    } else {
      setInternalAIChefOpen(true);
    }
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-medium active:scale-[0.97] transition-[transform,opacity] duration-150 ${
      active
        ? "bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-text)] font-semibold"
        : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]"
    }`;

  return (
    <>
      <nav
        aria-label={"Primary navigation"}
        className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/88 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-1.5 sm:gap-3">
            {/* Logo Gate (KEEP SVG mark untouched) */}
            <div className="flex items-center shrink-0 min-w-0">
              <Link
                href="/"
                onClick={handleLogoClick}
                className="inline-flex items-center min-h-[44px] pr-1 group active:scale-[0.97] transition-transform duration-150"
                aria-label={"whattoCook Home"}
              >
                <WhatToCookLogo size={26} wordmarkClassName="text-[15px] sm:text-lg" />
              </Link>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1 shrink-0">
              <Link
                href="/recipes"
                className={navLinkClass(pathname === "/recipes" || pathname?.startsWith("/recipes/"))}
              >
                <BookOpen size={15} weight={pathname?.startsWith("/recipes") ? "duotone" : "regular"} />
                <span>{"All Recipes"}</span>
              </Link>

              <button
                type="button"
                onClick={handleOpenAI}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta-soft)] active:scale-[0.97] transition-[transform,opacity] duration-150"
              >
                <Sparkle size={15} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                <span>{"AI Chef Studio"}</span>
              </button>

              <Link
                href="/request-recipe"
                className={navLinkClass(pathname?.startsWith("/request-recipe") ?? false)}
              >
                <NotePencil
                  size={15}
                  weight={pathname?.startsWith("/request-recipe") ? "duotone" : "regular"}
                />
                <span>{"Request"}</span>
              </Link>
            </div>

            {/* Desktop Instant Search with Cmd+K */}
            <div
              ref={searchWrapRef}
              className="hidden md:flex relative items-center bg-[var(--color-card)] border border-[var(--color-border)] rounded-full px-3 py-1.5 w-full max-w-[270px] lg:max-w-xs focus-within:border-[var(--color-terracotta)] transition-colors duration-150"
            >
              <MagnifyingGlass
                size={15}
                weight="regular"
                className="text-[var(--color-ink-muted)] mr-2 shrink-0"
                aria-hidden="true"
              />
              <label htmlFor="navbar-desktop-search" className="sr-only">
                {"Search by dish or ingredient"}
              </label>
              <input
                ref={searchInputRef}
                id="navbar-desktop-search"
                type="text"
                placeholder={"Search dish or ingredient..."}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    triggerSearchEnter();
                    setShowSuggestions(false);
                  }
                }}
                className="flex-1 bg-transparent outline-none text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] min-w-0"
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label={"Clear search"}
                  onClick={() => setSearchQuery("")}
                  className="p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] rounded-full active:scale-[0.97] transition-[transform,opacity] duration-150"
                >
                  <X size={13} weight="bold" />
                </button>
              ) : (
                <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-medium rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-ink-muted)] shrink-0">
                  ⌘K
                </kbd>
              )}

              {/* Suggestions Dropdown */}
              <AnimatePresence mode="wait">
                {showSuggestions && suggestions.length > 0 && (
                  <motion.div
                    key="navbar-suggestions"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={reduced ? INSTANT : MICRO}
                    className="absolute top-full left-0 right-0 mt-2 bg-[var(--color-card)] rounded-2xl shadow-xl border border-[var(--color-border)] overflow-hidden z-50 max-h-80 overflow-y-auto"
                  >
                    {suggestions.map((s, i) => (
                      <button
                        key={`${s.slug}-${i}`}
                        type="button"
                        onClick={() => handleSelect(s)}
                        className="w-full px-3.5 py-2.5 text-left hover:bg-[var(--color-surface-subtle)] flex items-center justify-between gap-2 active:scale-[0.98] transition-[transform,opacity] duration-150 border-b border-[var(--color-border)] last:border-0"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CookingPot
                            size={15}
                            weight="duotone"
                            className="text-[var(--color-terracotta-text)] shrink-0"
                          />
                          <span className="text-xs font-medium text-[var(--color-ink)] truncate">
                            {s.label}
                          </span>
                        </div>
                        {s.cuisine && (
                          <span className="text-[10px] font-mono text-[var(--color-ink-muted)] shrink-0">
                            {s.cuisine}
                          </span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              
              <ThemeToggle className="min-w-[44px] min-h-[44px]" />

              <div className="hidden sm:flex items-center">
                <AuthButton inline />
              </div>

              {/* Mobile Search & Menu Toggle (44x44px touch targets) */}
              <div className="flex md:hidden items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileSearchOpen((prev) => !prev);
                    setMobileMenuOpen(false);
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.97] transition-[transform,opacity] duration-150"
                  aria-label={"Toggle search"}
                  aria-expanded={mobileSearchOpen}
                >
                  <MagnifyingGlass size={17} weight="regular" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen((prev) => !prev);
                    setMobileSearchOpen(false);
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.97] transition-[transform,opacity] duration-150"
                  aria-label={"Toggle menu"}
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X size={17} weight="bold" /> : <List size={17} weight="bold" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Search Drawer */}
          <AnimatePresence mode="wait">
            {mobileSearchOpen && (
              <motion.div
                key="mobile-search-drawer"
                ref={mobileDrawerRef}
                tabIndex={-1}
                variants={getVariants(DRAWER_TOP_VARIANTS, reduced)}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden border-t border-[var(--color-border)] py-3"
              >
                <div className="relative flex items-center bg-[var(--color-card)] border border-[var(--color-border)] rounded-full pl-3.5 pr-1.5 py-1.5">
                  <MagnifyingGlass
                    size={16}
                    className="text-[var(--color-ink-muted)] mr-2 shrink-0"
                  />
                  <label htmlFor="navbar-mobile-search" className="sr-only">
                    {"Search recipes or ingredients"}
                  </label>
                  <input
                    id="navbar-mobile-search"
                    type="text"
                    placeholder={"Search recipes or ingredients..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        triggerSearchEnter();
                        setMobileSearchOpen(false);
                      }
                    }}
                    className="flex-1 bg-transparent outline-none text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] min-w-0"
                    autoFocus
                  />
                  <button
                    type="button"
                    aria-label={"Submit search"}
                    onClick={() => {
                      triggerSearchEnter();
                      setMobileSearchOpen(false);
                    }}
                    className="ml-1 min-w-[44px] min-h-[44px] flex items-center justify-center bg-[var(--color-terracotta)] text-white rounded-full active:scale-[0.97] transition-transform duration-150"
                  >
                    <ArrowRight size={16} weight="bold" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Menu Drawer */}
          <AnimatePresence mode="wait">
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu-drawer"
                ref={mobileDrawerRef}
                tabIndex={-1}
                variants={getVariants(DRAWER_TOP_VARIANTS, reduced)}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden border-t border-[var(--color-border)] py-3 space-y-1.5"
              >
                <Link
                  href="/recipes"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.98] transition-[transform,opacity] duration-150"
                >
                  <BookOpen size={18} weight="duotone" className="text-[var(--color-ink-soft)]" />
                  <span>{"All Recipes"}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleOpenAI}
                  className="w-full flex items-center gap-2.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold text-[var(--color-terracotta-text)] bg-[var(--color-terracotta-soft)] text-left active:scale-[0.98] transition-[transform,opacity] duration-150"
                >
                  <Sparkle size={18} weight="duotone" />
                  <span>{"AI Chef Studio"}</span>
                </button>

                <Link
                  href="/request-recipe"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.98] transition-[transform,opacity] duration-150"
                >
                  <NotePencil size={18} weight="duotone" className="text-[var(--color-ink-soft)]" />
                  <span>{"Request a Recipe"}</span>
                </Link>

                <div className="pt-2 border-t border-[var(--color-border)] px-2 sm:hidden flex items-center justify-between">
                  <span className="text-xs text-[var(--color-ink-muted)] font-medium">
                    {"Account"}
                  </span>
                  <AuthButton inline />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Self-hosted AI Chef Studio modal when parent doesn't supply one */}
      {!onOpenAIChef && (
        <AIChefModal
          isOpen={internalAIChefOpen}
          onClose={() => setInternalAIChefOpen(false)}
        />
      )}
    </>
  );
}
