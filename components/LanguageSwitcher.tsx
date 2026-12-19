"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useI18n } from "@/components/i18n/I18n";
import { LOCALES, LOCALE_NAMES, localePath, splitLocale, type Locale } from "@/lib/i18n/config";

/** Remember the visitor's choice (read by middleware on their next visit). */
function remember(lang: Locale) {
  document.cookie = `lang=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

/**
 * Same page in another language: "/fr/about" → "/de/about". Pages whose
 * address differs by language (blog articles) list their translations in
 * <link rel="alternate" hreflang> tags, which take precedence.
 */
function useTargets() {
  const pathname = usePathname() || "/";
  const { path } = splitLocale(pathname);
  const [alternates, setAlternates] = useState<Partial<Record<Locale, string>>>({});
  // The address's query (?type=editing…) is kept when switching language. It
  // is read after the page loads: the server renders without it, and reading
  // it during the first render made the links differ (a hydration error).
  const [query, setQuery] = useState("");
  useEffect(() => {
    const found: Partial<Record<Locale, string>> = {};
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((link) => {
      const l = link.getAttribute("hreflang") as Locale;
      if ((LOCALES as readonly string[]).includes(l)) found[l] = new URL(link.href).pathname;
    });
    setAlternates(found);
    setQuery(window.location.search);
  }, [pathname]);
  // A blog article's address differs per language: until its translations
  // are read (and for search engines reading the first HTML), link to that
  // language's blog list rather than a guessed address that may not exist.
  const fallback = (l: Locale) => (path.startsWith("/blog/") ? localePath(l, "/blog") : localePath(l, path));
  return (l: Locale) => (alternates[l] ?? fallback(l)) + query;
}

/** Compact dropdown for the desktop header. */
export function LanguageMenu() {
  const { lang, t } = useI18n();
  const target = useTargets();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.nav.language}
        className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-ink"
      >
        <Globe size={16} aria-hidden />
        <span className="uppercase">{lang}</span>
        <ChevronDown size={13} aria-hidden />
      </button>
      {open && (
        <ul
          role="menu"
          className="ew-pop absolute end-0 z-50 mt-2 grid w-80 grid-cols-2 overflow-hidden rounded-lg border border-border bg-white p-1 shadow-lg"
        >
          {LOCALES.map((l) => (
            <li key={l}>
              <a
                href={target(l)}
                hrefLang={l}
                lang={l}
                role="menuitem"
                onClick={() => remember(l)}
                className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary"
              >
                {LOCALE_NAMES[l]}
                {l === lang && <Check size={15} className="text-gold" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Full list for the mobile menu and the footer. */
export function LanguageList({ className = "" }: { className?: string }) {
  const { lang } = useI18n();
  const target = useTargets();
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {LOCALES.map((l) => (
        <li key={l}>
          <a
            href={target(l)}
            hrefLang={l}
            lang={l}
            onClick={() => remember(l)}
            aria-current={l === lang ? "true" : undefined}
            className={`inline-flex rounded-full border px-3 py-1.5 text-sm ${
              l === lang
                ? "border-ink bg-ink font-semibold text-white"
                : "border-border text-foreground hover:border-ink"
            }`}
          >
            {LOCALE_NAMES[l]}
          </a>
        </li>
      ))}
    </ul>
  );
}
