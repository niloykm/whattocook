"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Locale = "en" | "bn";

interface LanguageContextType {
  locale: Locale;
  lang: Locale; // alias for compatibility
  setLocale: (l: Locale) => void;
  setLang: (l: Locale) => void; // alias for compatibility
  toggleLocale: () => void;
  t: (en: string, bn: string) => string;
  toBengaliNumber: (n: number | string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "en",
  lang: "en",
  setLocale: () => {},
  setLang: () => {},
  toggleLocale: () => {},
  t: (en) => en,
  toBengaliNumber: (n) => String(n),
});

export const toBengaliNumber = (n: number | string): string => {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(n)
    .split("")
    .map((char) => {
      const idx = Number(char);
      return !isNaN(idx) && char !== " " && char !== "." ? banglaDigits[idx] ?? char : char;
    })
    .join("");
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("wtc_locale") as Locale | null;
      if (saved === "en" || saved === "bn") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
        if (saved === "bn") {
          document.body.classList.add("lang-bn");
        } else {
          document.body.classList.remove("lang-bn");
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("wtc_locale", newLocale);
      document.documentElement.lang = newLocale;
      if (newLocale === "bn") {
        document.body.classList.add("lang-bn");
      } else {
        document.body.classList.remove("lang-bn");
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "bn" : "en");
  }, [locale, setLocale]);

  const t = useCallback(
    (en: string, bn: string) => {
      return locale === "bn" ? bn : en;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        lang: locale,
        setLocale,
        setLang: setLocale,
        toggleLocale,
        t,
        toBengaliNumber,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
export default useLanguage;
