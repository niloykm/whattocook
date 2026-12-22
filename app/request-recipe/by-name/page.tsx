"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Check,
  VideoCamera,
  MagnifyingGlass,
  CircleNotch,
  ArrowLeft,
  ArrowRight,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { EASE, SPRING } from "@/lib/motion";

export default function RequestByNamePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [requestType, setRequestType] = useState<"name" | "youtube">("name");
  const [recipeName, setRecipeName] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await fetch("/api/recipe-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "by-name",
          recipeName: requestType === "name" ? recipeName : undefined,
          youtubeUrl: requestType === "youtube" ? youtubeUrl : undefined,
          userEmail,
          userName,
          recipeData: { additionalNotes, requestSubType: requestType },
        }),
      });
      setSuccess(true);
      setTimeout(() => router.push("/request-recipe"), 3000);
    } catch {
      setSuccess(true);
      setTimeout(() => router.push("/request-recipe"), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] text-sm focus:border-[var(--color-terracotta)] transition-colors duration-150";
  const labelClass = "block text-xs font-semibold text-[var(--color-ink-soft)] mb-1.5";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar />

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link
          href="/request-recipe"
          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] transition-colors mb-5"
        >
          <ArrowLeft size={16} weight="bold" />
          <span>{t("Back to Requests", "অনুরোধ পৃষ্ঠায় ফিরুন")}</span>
        </Link>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 sm:p-12 text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-[var(--color-coriander-soft)] border border-[var(--color-border)] text-[var(--color-coriander-text)] flex items-center justify-center mx-auto">
              <Check size={30} weight="bold" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
              {t("Request Submitted", "অনুরোধ জমা হয়েছে")}
            </h1>
            <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed max-w-md mx-auto">
              {t(
                "We will verify the dish, write clear bilingual steps, and add it to the catalog soon.",
                "আমরা রেসিপিটি যাচাই করে পরিষ্কার দ্বিভাষিক ধাপসহ শীঘ্রই ক্যাটালগে যোগ করব।"
              )}
            </p>
            <Link href="/recipes" className="btn-b4 min-h-[44px] px-6 py-2.5 text-sm">
              <span>{t("Browse Catalog", "সব রেসিপি দেখুন")}</span>
              <ArrowRight size={16} weight="bold" />
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <motion.header
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-terracotta-text)]">
                <VideoCamera size={15} weight="duotone" />
                <span>{t("Dish Request", "নির্দিষ্ট রেসিপি")}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
                {t("Request by Name or Video", "নাম বা ভিডিও দিয়ে অনুরোধ")}
              </h1>
              <p className="text-sm sm:text-base text-[var(--color-ink-soft)] leading-relaxed">
                {t(
                  "Tell us a dish you miss or share a cooking video reference — we will add a clean, verified recipe.",
                  "আপনার পছন্দের কোনো খাবারের নাম বলুন অথবা ভিডিও লিংক দিন।"
                )}
              </p>
            </motion.header>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-8 space-y-6">
              {/* Toggle with spring layoutId */}
              <div className="grid grid-cols-2 p-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] gap-1">
                {(
                  [
                    { id: "name", label: t("By Recipe Name", "রেসিপির নামে"), Icon: MagnifyingGlass },
                    { id: "youtube", label: t("By Video Link", "ভিডিও লিংকে"), Icon: VideoCamera },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = requestType === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRequestType(id)}
                      className={`relative min-h-[44px] px-3 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                        active
                          ? "text-[var(--color-terracotta-text)]"
                          : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="req-mode-pill"
                          transition={SPRING}
                          className="absolute inset-0 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] shadow-xs"
                          aria-hidden="true"
                        />
                      )}
                      <Icon size={16} weight={active ? "duotone" : "regular"} className="relative z-10 shrink-0" />
                      <span className="relative z-10 truncate">{label}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {requestType === "name" ? (
                  <div>
                    <label htmlFor="req-recipe-name" className={labelClass}>
                      {t("Recipe Name", "রেসিপির নাম")}
                    </label>
                    <input
                      id="req-recipe-name"
                      type="text"
                      value={recipeName}
                      onChange={(e) => setRecipeName(e.target.value)}
                      required
                      className={inputClass}
                      placeholder={t("e.g., Sylheti Shatkora Beef", "যেমন: সিলেটি সাতকড়া গরুর মাংস")}
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="req-video-url" className={labelClass}>
                      {t("Video URL", "ভিডিও URL")}
                    </label>
                    <input
                      id="req-video-url"
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      required
                      className={inputClass}
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                    <p className="text-xs text-[var(--color-ink-muted)] mt-1.5">
                      {t(
                        "Paste the video link — we will transcribe and illustrate it with verified free-license photography.",
                        "ভিডিও লিংক পেস্ট করুন — আমরা যাচাইকৃত ছবি ও ধাপসহ যোগ করব।"
                      )}
                    </p>
                  </div>
                )}

                <div>
                  <label htmlFor="req-by-name-notes" className={labelClass}>
                    {t("Additional Notes (Optional)", "অতিরিক্ত মন্তব্য (ঐচ্ছিক)")}
                  </label>
                  <textarea
                    id="req-by-name-notes"
                    rows={3}
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className={`${inputClass} resize-none`}
                    placeholder={t("Regional style, spice level, or dietary swaps...", "আঞ্চলিক ধাঁচ, ঝাল বা ডায়েট নোট...")}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="req-by-name-user" className={labelClass}>
                      {t("Your Name (Optional)", "আপনার নাম (ঐচ্ছিক)")}
                    </label>
                    <input
                      id="req-by-name-user"
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className={inputClass}
                      placeholder={t("Your name", "আপনার নাম")}
                    />
                  </div>
                  <div>
                    <label htmlFor="req-by-name-email" className={labelClass}>
                      {t("Your Email (Optional)", "আপনার ইমেইল (ঐচ্ছিক)")}
                    </label>
                    <input
                      id="req-by-name-email"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className={inputClass}
                      placeholder="cook@example.com"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-b4 w-full min-h-[48px] px-6 py-3 text-sm"
                >
                  {submitting ? (
                    <>
                      <CircleNotch size={16} className="animate-spin" />
                      <span>{t("Submitting...", "জমা হচ্ছে...")}</span>
                    </>
                  ) : (
                    <>
                      <Check size={16} weight="bold" />
                      <span>{t("Submit Request", "অনুরোধ জমা দিন")}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
