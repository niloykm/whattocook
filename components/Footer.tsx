"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react";
import WhatToCookLogo from "./WhatToCookLogo";
import { useLanguage, toBengaliNumber } from "./LanguageProvider";
import { RECIPES } from "@/data/recipes";

export default function Footer() {
  const { locale, t } = useLanguage();
  const totalCount = RECIPES.length;

  return (
    <footer className="mt-16 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Ft3 Asymmetric 2-Column Warm Cookbook Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Left column — Brand & editorial manifesto (7/12) */}
          <div className="md:col-span-7 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center group"
              onClick={() => {
                if (typeof window !== "undefined" && window.location.pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <WhatToCookLogo size={30} wordmarkClassName="text-xl" />
            </Link>

            <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed max-w-[52ch]">
              {t(
                "A bilingual modern spice & cast-iron cookbook built for real home kitchens. Match everyday pantry items to verified Bangladeshi classics and global dishes with exact measurements and step timers.",
                "বাস্তব ঘরোয়া রান্নার জন্য তৈরি দ্বিভাষিক আধুনিক রান্নাবই। হাতে থাকা উপকরণ দিয়েই খুঁজে নিন খাঁটি বাঙালি ও বিশ্বমানের রেসিপি — সঠিক মাপ ও ধাপভিত্তিক টাইমারসহ।"
              )}
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--color-ink-muted)] tabular-nums pt-1">
              <span className="w-2 h-2 rounded-full bg-[var(--color-coriander)]" />
              <span>
                {locale === "bn"
                  ? `${toBengaliNumber(totalCount)}+ যাচাইকৃত রেসিপি · ০ পেইড এপিআই`
                  : `${totalCount} verified recipes · Free-license photography`}
              </span>
            </div>
          </div>

          {/* Right column — Compact link groups (5/12) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[var(--color-ink-muted)]">
                {t("Kitchen", "কিচেন")}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors"
                  >
                    {t("Pantry Matcher", "প্যান্ট্রি ম্যাচার")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/recipes"
                    className="text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors"
                  >
                    {t("All Recipes", "সব রেসিপি")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/request-recipe"
                    className="text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors"
                  >
                    {t("Request a Recipe", "রেসিপি অনুরোধ")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/request-recipe/submit"
                    className="text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors"
                  >
                    {t("Submit Yours", "রেসিপি জমা দিন")}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[var(--color-ink-muted)]">
                {t("Studio", "স্টুডিও")}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://niloykm.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors"
                  >
                    <span>Niloy Kumar Mohonta</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:niloykumarmohonta@gmail.com"
                    className="inline-flex items-center gap-1.5 text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors break-all"
                  >
                    <EnvelopeSimple size={14} weight="duotone" className="shrink-0" />
                    <span>{t("Contact", "যোগাযোগ")}</span>
                  </a>
                </li>
                <li className="text-xs text-[var(--color-ink-muted)] pt-2">
                  {t("Open-data via TheMealDB, Pexels & Unsplash.", "তথ্যসূত্র: TheMealDB, Pexels ও Unsplash।")}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
          <p className="font-mono">
            © 2026 whattoCook. {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <p>
            {t(
              "Crafted for everyday home cooks · Light & Cast-Iron Dark",
              "প্রতিদিনের ঘরোয়া রান্নার জন্য · লাইট ও ডার্ক থিম"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
