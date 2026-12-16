// Helpers for pages under app/[lang].
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, LOCALE_TAGS, SITE_URL, isLocale, languageAlternates, localePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export type LangParams = { params: Promise<{ lang: string }> };

/** The page's language and translations (404 for an unknown language). */
export async function pageLang(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: getDictionary(lang) };
}

/** Title, description, canonical address and the same page in every language. */
/**
 * Search results cut titles at about 60 characters, so the brand suffix is
 * dropped when it would not fit (the brand still shows as the site name).
 */
export function searchTitle(title: string) {
  return title.length > 60 && title.endsWith(" | EduWrites") ? title.slice(0, -" | EduWrites".length) : title;
}

export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
  opts: { index?: boolean; /** Paths that differ by language (blog articles). */ paths?: Record<Locale, string>; type?: "website" | "article" } = {},
): Metadata {
  const url = SITE_URL + localePath(lang, path);
  return {
    title: searchTitle(title),
    description,
    alternates: languageAlternates(lang, opts.paths ?? path),
    // Set in full on every page: Next.js replaces the layout's openGraph rather than merging it.
    openGraph: {
      title,
      description,
      url,
      type: opts.type ?? "website",
      siteName: "EduWrites",
      locale: LOCALE_TAGS[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => LOCALE_TAGS[l]),
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "EduWrites" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
    ...(opts.index === false ? { robots: { index: false, follow: true } } : {}),
  };
}
