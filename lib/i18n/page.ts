// Helpers for pages under app/[lang].
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALE_TAGS, SITE_URL, isLocale, languageAlternates, localePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export type LangParams = { params: Promise<{ lang: string }> };

/** The page's language and translations (404 for an unknown language). */
export async function pageLang(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: getDictionary(lang) };
}

/** Title, description, canonical address and the same page in every language. */
export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
  opts: { index?: boolean } = {},
): Metadata {
  const url = SITE_URL + localePath(lang, path);
  return {
    title,
    description,
    alternates: languageAlternates(lang, path),
    openGraph: { title, description, url, type: "website", locale: LOCALE_TAGS[lang], siteName: "EduWrites" },
    ...(opts.index === false ? { robots: { index: false, follow: true } } : {}),
  };
}
