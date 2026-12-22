"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  NotePencil,
  Basket,
  VideoCamera,
  ArrowRight,
  CookingPot,
} from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import { EASE } from "@/lib/motion";

export default function RequestRecipePage() {
  const { locale, t } = useLanguage();

  const requestTypes = [
    {
      Icon: NotePencil,
      title: t("Submit Your Recipe", "আপনার রেসিপি জমা দিন"),
      description: t(
        "Share a cherished family dish or everyday favorite with structured ingredients, Bangla & English notes, and cooking steps.",
        "আপনার পরিবারের প্রিয় বা প্রতিদিনের যেকোনো রেসিপি উপকরণ ও ধাপসহ বাংলা ও ইংরেজিতে আমাদের সাথে শেয়ার করুন।"
      ),
      href: "/request-recipe/submit",
      cta: t("Start Writing", "লিখা শুরু করুন"),
      badge: t("Community", "কমিউনিটি"),
    },
    {
      Icon: Basket,
      title: t("Request by Ingredients", "উপকরণ দিয়ে রেসিপি চাই"),
      description: t(
        "Tell us what is sitting in your kitchen right now. Generate a recipe immediately with AI Chef or send a request for our curators.",
        "আপনার রান্নাঘরে এখন যা আছে তা নির্বাচন করুন — সাথে সাথে এআই শেফ দিয়ে বানান অথবা আমাদের টিমের কাছে অনুরোধ পাঠান।"
      ),
      href: "/request-recipe/by-ingredients",
      cta: t("Pick Ingredients", "উপকরণ বাছাই করুন"),
      badge: t("Fastest", "সবচেয়ে দ্রুত"),
    },
    {
      Icon: VideoCamera,
      title: t("Request by Name or Video", "নাম বা ভিডিও দিয়ে চাই"),
      description: t(
        "Missing a classic dish or a favorite cooking tutorial? Share the recipe name or video link and we will verify and add it.",
        "কোনো পছন্দের রান্না বা ভিডিও খুঁজে পাচ্ছেন না? নাম অথবা ভিডিও লিংক দিন — আমরা যাচাই করে ক্যাটালগে যোগ করব।"
      ),
      href: "/request-recipe/by-name",
      cta: t("Send Request", "অনুরোধ পাঠান"),
      badge: t("Curated", "কিউরেটেড"),
    },
  ];

  const steps = [
    {
      num: "01",
      title: t("Choose a path", "ধরন নির্বাচন করুন"),
      desc: t(
        "Submit a complete recipe, pick pantry items, or share a dish title.",
        "সম্পূর্ণ রেসিপি জমা দিন, উপকরণ বেছে নিন, অথবা খাবারের নাম লিখুন।"
      ),
    },
    {
      num: "02",
      title: t("Editorial review", "যাচাই ও পরিমার্জনা"),
      desc: t(
        "We verify measurements, timers, bilingual names, and free-license imagery.",
        "আমরা মাপ, টাইমার, দ্বিভাষিক নাম ও কপিরাইট-মুক্ত ছবি যাচাই করি।"
      ),
    },
    {
      num: "03",
      title: t("Published to catalog", "ক্যাটালগে যুক্ত"),
      desc: t(
        "Your dish goes live in the pantry matcher for every home cook.",
        "আপনার রেসিপিটি সবার প্যান্ট্রি ম্যাচারে ব্যবহারের জন্য প্রকাশ করা হয়।"
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Editorial Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="max-w-[68ch] mb-10 sm:mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-terracotta-text)]">
            <CookingPot size={14} weight="duotone" />
            <span>{t("Community Test Kitchen", "কমিউনিটি টেস্ট কিচেন")}</span>
          </div>

          <h1
            className="font-display font-semibold text-[var(--color-ink)] leading-[1.08] tracking-[-0.025em]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            {t("Request or Share a Recipe", "রেসিপি অনুরোধ বা শেয়ার করুন")}
          </h1>

          <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed max-w-[60ch]">
            {t(
              "Help shape WhatToCook. Contribute a family classic, match unusual pantry ingredients, or ask our editors to test and publish a dish you love.",
              "WhatToCook সমৃদ্ধ করতে আমাদের সাহায্য করুন — আপনার প্রিয় রেসিপি যোগ করুন অথবা নতুন কোনো খাবারের জন্য অনুরোধ জানান।"
            )}
          </p>
        </motion.header>

        {/* Three Warm Hairline Cards */}
        <section
          aria-label={t("Request options", "অনুরোধের ধরন")}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
        >
          {requestTypes.map(({ Icon, title, description, href, cta, badge }, idx) => (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.06, ease: EASE }}
              className="h-full"
            >
              <Link
                href={href}
                className="group wtc-card h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-terracotta-soft)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-terracotta-text)]">
                      <Icon size={24} weight="duotone" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink-soft)]">
                      {badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)] leading-snug">
                      {title}
                    </h2>
                    <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--color-border)]">
                  <span className="btn-b4 w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-xs sm:text-sm">
                    <span>{cta}</span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </section>

        {/* How It Works — Warm Ledger */}
        <section className="mt-14 sm:mt-16 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-[var(--color-border)]">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--color-ink)]">
              {t("How it works", "এটি কীভাবে কাজ করে")}
            </h2>
            <p className="text-xs font-mono text-[var(--color-ink-muted)]">
              {t("Zero spam · Free community catalog", "বিনামূল্যে কমিউনিটি ক্যাটালগ")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-6">
            {steps.map((s) => (
              <div key={s.num} className="space-y-2">
                <span className="font-mono text-sm font-semibold text-[var(--color-terracotta-text)] tabular-nums">
                  {locale === "bn" ? toBengaliNumber(s.num) : s.num}
                </span>
                <h3 className="text-base font-semibold text-[var(--color-ink)]">
                  {s.title}
                </h3>
                <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed max-w-[36ch]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
