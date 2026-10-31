"use client";

import { useLanguage as useLangFromProvider, Locale as LocaleType } from "../components/LanguageProvider";

export type Locale = LocaleType;

export default function useLanguage() {
  return useLangFromProvider();
}

export { useLanguage };
