// Prices are the same number everywhere; visitors in Europe see them in
// euros (€), everyone else in US dollars ($). The visitor's country comes
// from Cloudflare (the cf-ipcountry request header).

export type Currency = "USD" | "EUR";

// European countries (ISO 3166 codes), including non-EU ones like the UK,
// Switzerland and Norway.
const EUROPE = new Set(
  "AD AL AT AX BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GG GI GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SJ SK SM UA VA XK".split(
    " ",
  ),
);

export function currencyForCountry(country: string | null | undefined): Currency {
  return country && EUROPE.has(country.toUpperCase()) ? "EUR" : "USD";
}

/** The currency for this request, from the visitor's country. */
export function currencyForRequest(req: Request): Currency {
  return currencyForCountry(req.headers.get("cf-ipcountry"));
}

export const asCurrency = (v: unknown): Currency => (v === "EUR" ? "EUR" : "USD");
