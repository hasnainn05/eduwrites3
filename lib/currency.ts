// Prices are the same number everywhere; only the currency changes with the
// visitor's country: pounds (£) in the UK, euros (€) elsewhere in Europe,
// US dollars ($) everywhere else. The country comes from Cloudflare (the
// cf-ipcountry request header).

export type Currency = "USD" | "EUR" | "GBP";

// The UK and the Crown Dependencies.
const POUND = new Set(["GB", "GG", "JE", "IM"]);

// Other European countries (ISO 3166 codes), including non-EU ones like
// Switzerland and Norway.
const EUROPE = new Set(
  "AD AL AT AX BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GI GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SJ SK SM UA VA XK".split(
    " ",
  ),
);

export function currencyForCountry(country: string | null | undefined): Currency {
  const c = (country ?? "").toUpperCase();
  return POUND.has(c) ? "GBP" : EUROPE.has(c) ? "EUR" : "USD";
}

/** The currency for this request, from the visitor's country. */
export function currencyForRequest(req: Request): Currency {
  return currencyForCountry(req.headers.get("cf-ipcountry"));
}

export const asCurrency = (v: unknown): Currency => {
  const s = String(v ?? "").toUpperCase();
  return s === "EUR" ? "EUR" : s === "GBP" ? "GBP" : "USD";
};
