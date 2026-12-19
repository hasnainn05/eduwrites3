// Languages the website is available in. English is the default and has no
// prefix (eduwrites.com/about); the others live under their code
// (eduwrites.com/fr/about). The admin panel is English only.

export const LOCALES = ["en", "fr", "de", "es", "it", "pt", "nl", "ar", "zh", "ru", "tr", "pl", "id", "sv"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const SITE_URL = "https://eduwrites.com";

/** Each language's own name, for the language switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  ar: "العربية",
  zh: "中文",
  ru: "Русский",
  tr: "Türkçe",
  pl: "Polski",
  id: "Bahasa Indonesia",
  sv: "Svenska",
};

/** Open Graph / hreflang region codes. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  es: "es_ES",
  it: "it_IT",
  pt: "pt_PT",
  nl: "nl_NL",
  ar: "ar_SA",
  zh: "zh_CN",
  ru: "ru_RU",
  tr: "tr_TR",
  pl: "pl_PL",
  id: "id_ID",
  sv: "sv_SE",
};

/** Text direction: Arabic is written right to left. */
export const localeDir = (lang: Locale): "rtl" | "ltr" => (lang === "ar" ? "rtl" : "ltr");

export const isLocale = (v: unknown): v is Locale => typeof v === "string" && (LOCALES as readonly string[]).includes(v);

/** "/about" in French → "/fr/about"; in English → "/about". */
export function localePath(lang: Locale, path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/**
 * Split "/fr/about" into { lang: "fr", path: "/about" }. English pages are
 * rendered from "/en/…" behind the scenes, so "/en/about" also gives "/about"
 * (the server and the browser then agree on the path).
 */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (isLocale(first)) return { lang: first, path: `/${rest.join("/")}` };
  return { lang: DEFAULT_LOCALE, path: pathname || "/" };
}

/**
 * Metadata for search engines: this page's address in every language.
 * `path` is the same in every language, or a map when it differs (blog articles).
 */
export function languageAlternates(lang: Locale, path: string | Record<Locale, string>) {
  const at = (l: Locale) => (typeof path === "string" ? path : path[l]);
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = SITE_URL + localePath(l, at(l));
  languages["x-default"] = SITE_URL + localePath(DEFAULT_LOCALE, at(DEFAULT_LOCALE));
  return { canonical: SITE_URL + localePath(lang, at(lang)), languages };
}
