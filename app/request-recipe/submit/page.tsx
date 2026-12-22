"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  Trash,
  CircleNotch,
  NotePencil,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage, toBengaliNumber } from "@/components/LanguageProvider";
import { EASE } from "@/lib/motion";

type IngredientInput = {
  name_en: string;
  name_bn: string;
  quantity: string;
  unit_en: string;
  unit_bn: string;
};

type StepInput = {
  step_number: number;
  instruction_en: string;
  instruction_bn: string;
};

const FOOD_CATEGORIES = [
  { value: "Savory", label_en: "Savory", label_bn: "ঝাল / নোনতা" },
  { value: "Lunch", label_en: "Lunch", label_bn: "দুপুরের খাবার" },
  { value: "Dinner", label_en: "Dinner", label_bn: "রাতের খাবার" },
  { value: "Breakfast", label_en: "Breakfast", label_bn: "নাস্তা" },
  { value: "Snack", label_en: "Snack", label_bn: "স্ন্যাকস" },
  { value: "Dessert", label_en: "Dessert", label_bn: "ডেজার্ট" },
  { value: "Side Dish", label_en: "Side Dish", label_bn: "সাইড ডিশ" },
];

export default function SubmitRecipePage() {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title_en: "",
    title_bn: "",
    cuisine: "",
    category: "",
    foodCategory: "Dinner",
    difficulty: "Medium",
    prep_time: 20,
    cook_time: 30,
    servings: 4,
    userEmail: "",
    userName: "",
  });

  const [ingredients, setIngredients] = useState<IngredientInput[]>([
    { name_en: "", name_bn: "", quantity: "", unit_en: "", unit_bn: "" },
  ]);

  const [steps, setSteps] = useState<StepInput[]>([
    { step_number: 1, instruction_en: "", instruction_bn: "" },
  ]);

  const addIngredient = () => {
    setIngredients((prev) => [
      ...prev,
      { name_en: "", name_bn: "", quantity: "", unit_en: "", unit_bn: "" },
    ]);
  };

  const removeIngredient = (index: number) => {
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  };

  const addStep = () => {
    setSteps((prev) => [
      ...prev,
      { step_number: prev.length + 1, instruction_en: "", instruction_bn: "" },
    ]);
  };

  const removeStep = (index: number) => {
    setSteps((prev) =>
      prev.filter((_, i) => i !== index).map((s, i) => ({ ...s, step_number: i + 1 }))
    );
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const recipeData = { ...formData, ingredients, steps };

    try {
      try {
        const saved = JSON.parse(localStorage.getItem("wtc_user_submitted_recipes") || "[]");
        saved.unshift({ id: Date.now(), ...recipeData });
        localStorage.setItem("wtc_user_submitted_recipes", JSON.stringify(saved));
      } catch {}

      await fetch("/api/recipe-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "submit",
          title: formData.title_en || formData.title_bn,
          recipeData,
          userEmail: formData.userEmail,
          userName: formData.userName,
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
    "w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] text-sm focus:border-[var(--color-terracotta)] transition-colors duration-150";
  const labelClass = "block text-xs font-semibold text-[var(--color-ink-soft)] mb-1.5";
  const totalSteps = 4;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-ink)]">
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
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
              {t("Recipe Submitted", "রেসিপি জমা হয়েছে")}
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-ink-soft)] max-w-md mx-auto leading-relaxed">
              {t(
                "Thank you for sharing your dish. We saved a local copy and will review it for the catalog shortly.",
                "আপনার রেসিপি শেয়ার করার জন্য ধন্যবাদ! আমরা এটি সংরক্ষণ করেছি এবং শীঘ্রই যাচাই করব।"
              )}
            </p>
            <div className="pt-2">
              <Link href="/recipes" className="btn-b4 min-h-[44px] px-6 py-2.5 text-sm">
                <span>{t("Browse Catalog", "সব রেসিপি দেখুন")}</span>
                <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <header className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-terracotta-text)]">
                <NotePencil size={15} weight="duotone" />
                <span>{t("Community Submission", "কমিউনিটি রেসিপি")}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
                {t("Submit Your Recipe", "আপনার রেসিপি জমা দিন")}
              </h1>
            </header>

            {/* Step Progress Ledger */}
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-colors duration-200 ${
                      step <= currentStep
                        ? "bg-[var(--color-terracotta)]"
                        : "bg-[var(--color-border)]"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs font-mono text-[var(--color-ink-muted)] tabular-nums">
                {locale === "bn"
                  ? `ধাপ ${toBengaliNumber(currentStep)} / ${toBengaliNumber(totalSteps)}`
                  : `Step ${currentStep} of ${totalSteps}`}
              </p>
            </div>

            {/* Warm Form Card */}
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="space-y-5"
                  >
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                      {t("Basic Information", "মৌলিক তথ্য")}
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sub-title-en" className={labelClass}>
                          {t("Recipe Name (English)", "রেসিপির নাম (ইংরেজি)")}
                        </label>
                        <input
                          id="sub-title-en"
                          type="text"
                          value={formData.title_en}
                          onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                          className={inputClass}
                          placeholder="e.g., Shorshe Ilish"
                        />
                      </div>
                      <div>
                        <label htmlFor="sub-title-bn" className={labelClass}>
                          {t("Recipe Name (Bangla)", "রেসিপির নাম (বাংলা)")}
                        </label>
                        <input
                          id="sub-title-bn"
                          type="text"
                          value={formData.title_bn}
                          onChange={(e) => setFormData({ ...formData, title_bn: e.target.value })}
                          className={`${inputClass} font-bangla`}
                          placeholder="যেমন: সর্ষে ইলিশ"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sub-cuisine" className={labelClass}>
                          {t("Cuisine", "খাবারের ধরন")}
                        </label>
                        <input
                          id="sub-cuisine"
                          type="text"
                          value={formData.cuisine}
                          onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
                          className={inputClass}
                          placeholder="Bangladeshi, Indian, Italian..."
                        />
                      </div>
                      <div>
                        <label htmlFor="sub-meal" className={labelClass}>
                          {t("Meal Category", "খাবারের বিভাগ")}
                        </label>
                        <select
                          id="sub-meal"
                          value={formData.foodCategory}
                          onChange={(e) => setFormData({ ...formData, foodCategory: e.target.value })}
                          className={inputClass}
                        >
                          {FOOD_CATEGORIES.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                              {locale === "bn" ? cat.label_bn : cat.label_en}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div>
                        <label htmlFor="sub-prep" className={labelClass}>
                          {t("Prep (min)", "প্রস্তুতি (মি.)")}
                        </label>
                        <input
                          id="sub-prep"
                          type="number"
                          min={0}
                          value={formData.prep_time}
                          onChange={(e) =>
                            setFormData({ ...formData, prep_time: Number(e.target.value) || 0 })
                          }
                          className={`${inputClass} font-mono tabular-nums`}
                        />
                      </div>
                      <div>
                        <label htmlFor="sub-cook" className={labelClass}>
                          {t("Cook (min)", "রান্না (মি.)")}
                        </label>
                        <input
                          id="sub-cook"
                          type="number"
                          min={0}
                          value={formData.cook_time}
                          onChange={(e) =>
                            setFormData({ ...formData, cook_time: Number(e.target.value) || 0 })
                          }
                          className={`${inputClass} font-mono tabular-nums`}
                        />
                      </div>
                      <div>
                        <label htmlFor="sub-serv" className={labelClass}>
                          {t("Servings", "পরিবেশন")}
                        </label>
                        <input
                          id="sub-serv"
                          type="number"
                          min={1}
                          value={formData.servings}
                          onChange={(e) =>
                            setFormData({ ...formData, servings: Number(e.target.value) || 1 })
                          }
                          className={`${inputClass} font-mono tabular-nums`}
                        />
                      </div>
                      <div>
                        <label htmlFor="sub-diff" className={labelClass}>
                          {t("Difficulty", "কঠিনতা")}
                        </label>
                        <select
                          id="sub-diff"
                          value={formData.difficulty}
                          onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                          className={inputClass}
                        >
                          <option value="Easy">{t("Easy", "সহজ")}</option>
                          <option value="Medium">{t("Medium", "মাঝারি")}</option>
                          <option value="Hard">{t("Hard", "কঠিন")}</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                      {t("Ingredients", "উপকরণসমূহ")}
                    </h2>

                    <div className="space-y-3 max-h-[26rem] overflow-y-auto pr-1">
                      {ingredients.map((ing, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-semibold text-[var(--color-ink-soft)] tabular-nums">
                              {t("Ingredient", "উপকরণ")} #{index + 1}
                            </span>
                            {ingredients.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeIngredient(index)}
                                aria-label={t("Remove ingredient", "উপকরণ সরান")}
                                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta-soft)] transition-colors"
                              >
                                <Trash size={16} />
                              </button>
                            )}
                          </div>
                          <div className="grid sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              placeholder={t("Name (English)", "নাম (ইংরেজি)")}
                              value={ing.name_en}
                              onChange={(e) => {
                                const next = [...ingredients];
                                next[index] = { ...next[index], name_en: e.target.value };
                                setIngredients(next);
                              }}
                              className={inputClass}
                            />
                            <input
                              type="text"
                              placeholder={t("Name (Bangla)", "নাম (বাংলা)")}
                              value={ing.name_bn}
                              onChange={(e) => {
                                const next = [...ingredients];
                                next[index] = { ...next[index], name_bn: e.target.value };
                                setIngredients(next);
                              }}
                              className={`${inputClass} font-bangla`}
                            />
                            <input
                              type="text"
                              placeholder={t("Quantity (e.g. 2)", "পরিমাণ (যেমন: ২)")}
                              value={ing.quantity}
                              onChange={(e) => {
                                const next = [...ingredients];
                                next[index] = { ...next[index], quantity: e.target.value };
                                setIngredients(next);
                              }}
                              className={`${inputClass} font-mono tabular-nums`}
                            />
                            <input
                              type="text"
                              placeholder={t("Unit (cups, tbsp, g)", "একক (কাপ, চামচ, গ্রাম)")}
                              value={ing.unit_en}
                              onChange={(e) => {
                                const next = [...ingredients];
                                next[index] = {
                                  ...next[index],
                                  unit_en: e.target.value,
                                  unit_bn: e.target.value,
                                };
                                setIngredients(next);
                              }}
                              className={inputClass}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={addIngredient}
                      className="btn-b4-ghost min-h-[44px] px-4 py-2 text-xs sm:text-sm"
                    >
                      <Plus size={16} weight="bold" />
                      <span>{t("Add Ingredient", "আরও উপকরণ যোগ করুন")}</span>
                    </button>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                      {t("Cooking Steps", "রান্নার ধাপসমূহ")}
                    </h2>

                    <div className="space-y-3 max-h-[26rem] overflow-y-auto pr-1">
                      {steps.map((step, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] space-y-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-semibold text-[var(--color-ink-soft)] tabular-nums">
                              {t("Step", "ধাপ")} {step.step_number}
                            </span>
                            {steps.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeStep(index)}
                                aria-label={t("Remove step", "ধাপ সরান")}
                                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[var(--color-terracotta-text)] hover:bg-[var(--color-terracotta-soft)] transition-colors"
                              >
                                <Trash size={16} />
                              </button>
                            )}
                          </div>
                          <textarea
                            rows={2}
                            placeholder={t("Instruction (English)", "নির্দেশনা (ইংরেজি)")}
                            value={step.instruction_en}
                            onChange={(e) => {
                              const next = [...steps];
                              next[index] = { ...next[index], instruction_en: e.target.value };
                              setSteps(next);
                            }}
                            className={`${inputClass} resize-none`}
                          />
                          <textarea
                            rows={2}
                            placeholder={t("Instruction (Bangla)", "নির্দেশনা (বাংলা)")}
                            value={step.instruction_bn}
                            onChange={(e) => {
                              const next = [...steps];
                              next[index] = { ...next[index], instruction_bn: e.target.value };
                              setSteps(next);
                            }}
                            className={`${inputClass} font-bangla resize-none`}
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={addStep}
                      className="btn-b4-ghost min-h-[44px] px-4 py-2 text-xs sm:text-sm"
                    >
                      <Plus size={16} weight="bold" />
                      <span>{t("Add Step", "নতুন ধাপ যোগ করুন")}</span>
                    </button>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                      {t("Your Details (Optional)", "আপনার তথ্য (ঐচ্ছিক)")}
                    </h2>
                    <div>
                      <label htmlFor="sub-name" className={labelClass}>
                        {t("Your Name", "আপনার নাম")}
                      </label>
                      <input
                        id="sub-name"
                        type="text"
                        value={formData.userName}
                        onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                        className={inputClass}
                        placeholder={t("Name for credit", "কৃতজ্ঞতা প্রকাশের জন্য নাম")}
                      />
                    </div>
                    <div>
                      <label htmlFor="sub-email" className={labelClass}>
                        {t("Your Email", "আপনার ইমেইল")}
                      </label>
                      <input
                        id="sub-email"
                        type="email"
                        value={formData.userEmail}
                        onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
                        className={inputClass}
                        placeholder="cook@example.com"
                      />
                      <p className="text-xs text-[var(--color-ink-muted)] mt-1.5">
                        {t(
                          "We will notify you when your recipe goes live.",
                          "রেসিপি প্রকাশিত হলে আপনাকে জানানো হবে।"
                        )}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Controls */}
              <div className="flex items-center justify-between gap-3 mt-8 pt-6 border-t border-[var(--color-border)]">
                <button
                  type="button"
                  onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                  disabled={currentStep === 1}
                  className="btn-b4-ghost min-h-[44px] px-5 py-2.5 text-sm disabled:opacity-40"
                >
                  <ArrowLeft size={16} weight="bold" />
                  <span>{t("Previous", "পূর্ববর্তী")}</span>
                </button>

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => s + 1)}
                    className="btn-b4 min-h-[44px] px-6 py-2.5 text-sm"
                  >
                    <span>{t("Next", "পরবর্তী")}</span>
                    <ArrowRight size={16} weight="bold" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn-b4 min-h-[44px] px-6 py-2.5 text-sm"
                  >
                    {submitting ? (
                      <>
                        <CircleNotch size={16} className="animate-spin" />
                        <span>{t("Submitting...", "জমা হচ্ছে...")}</span>
                      </>
                    ) : (
                      <>
                        <Check size={16} weight="bold" />
                        <span>{t("Submit Recipe", "রেসিপি জমা দিন")}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
