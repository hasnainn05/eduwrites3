"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, localePath, type Locale } from "@/lib/i18n/config";
import type { ClientDict } from "@/lib/i18n/clientDict";

type Ctx = { lang: Locale; t: ClientDict };
const I18nContext = createContext<Ctx | null>(null);

/** Makes the page's language and its translations available to every component. */
export function I18nProvider({ lang, dict, children }: { lang: Locale; dict: ClientDict; children: ReactNode }) {
  return <I18nContext.Provider value={{ lang, t: dict }}>{children}</I18nContext.Provider>;
}

/**
 * The current language, its translations (`t`) and `href`, which turns a
 * path like "/about" into this language's address ("/fr/about").
 */
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  const { lang } = ctx;
  const href = useCallback((path: string) => localePath(lang, path), [lang]);
  return { ...ctx, href, isDefault: lang === DEFAULT_LOCALE };
}
