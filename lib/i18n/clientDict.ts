import type { Dict } from "@/lib/i18n/dictionaries/en";

/**
 * Sections only server-rendered pages use (page text, SEO, emails, API
 * messages). They are left out of what is sent to the browser, which keeps
 * every page smaller. TypeScript stops a browser component from using them.
 */
export const SERVER_ONLY_SECTIONS = ["serviceContent", "home", "email", "meta", "about", "api", "blog", "servicePage", "pricingPage"] as const;
export type ClientDict = Omit<Dict, (typeof SERVER_ONLY_SECTIONS)[number]>;

/** The part of a dictionary the browser needs. */
export function clientDict(d: Dict): ClientDict {
  const out: Partial<Dict> = { ...d };
  for (const k of SERVER_ONLY_SECTIONS) delete out[k];
  return out as ClientDict;
}
