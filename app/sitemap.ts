import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { LOCALES, SITE_URL, localePath } from "@/lib/i18n/config";

// Every public page in every language, each listing its translations
// (hreflang) so search engines show visitors the right language.
const PAGES: { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
    const languages = Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + localePath(l, path)]));
    return LOCALES.map((lang) => ({
      url: SITE_URL + localePath(lang, path),
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
