// Single source of truth for order options and pricing. Used by the price
// calculator (home + service pages) and the order form, so both always agree.
//
// To change prices, edit the per-page rates and the multipliers below.

export type OrderType = "writing" | "editing";

export const WORDS_PER_PAGE = 275; // double-spaced

// Price for one double-spaced page (275 words) at Undergraduate level,
// 14-day deadline. Single-spaced pages count as two pages.
export const BASE_PRICE_PER_PAGE: Record<OrderType, number> = {
  writing: 13.75,
  editing: 6.88,
};

// First-order discount shown on the calculator and order summary.
// Set to e.g. 0.15 for "15% off your first order"; 0 hides it.
export const FIRST_ORDER_DISCOUNT = 0;

export const ORDER_TYPES: { value: OrderType; label: string }[] = [
  { value: "writing", label: "Writing" },
  { value: "editing", label: "Editing & Proofreading" },
];

export interface PaperType {
  value: string;
  label: string;
  /** Stored on the order; one of the base service slugs. */
  service: string;
  /** Shown as an <optgroup> in the paper-type dropdowns. */
  group?: string;
}

const CHAPTERS = [
  ["introduction", "Introduction"],
  ["literature-review", "Literature review"],
  ["methodology", "Methodology"],
  ["results", "Results"],
  ["discussion", "Discussion"],
  ["conclusion", "Conclusion"],
] as const;

const chapters = (doc: "thesis" | "dissertation", docLabel: string): PaperType[] =>
  CHAPTERS.map(([value, label]) => ({
    value: `${doc}-${value}`,
    label: `${docLabel}: ${label}`,
    service: doc,
    group: `${docLabel} chapters`,
  }));

const WRITING_PAPERS: PaperType[] = [
  { value: "essay", label: "Essay", service: "essay" },
  { value: "assignment", label: "Assignment", service: "assignment" },
  { value: "research-proposal", label: "Research proposal", service: "research" },
  { value: "report", label: "Report", service: "assignment" },
  { value: "research-paper", label: "Research paper", service: "research" },
  { value: "research-publication", label: "Research paper for publication", service: "research" },
  { value: "case-study", label: "Case study", service: "assignment" },
  { value: "literature-review", label: "Literature review", service: "research" },
  { value: "article", label: "Article", service: "research" },
  { value: "thesis", label: "Thesis (full)", service: "thesis" },
  { value: "dissertation", label: "Dissertation (full)", service: "dissertation" },
  ...chapters("thesis", "Thesis"),
  ...chapters("dissertation", "Dissertation"),
  { value: "other", label: "Other", service: "essay" },
];

// Editing covers the same documents; every editing order is "proofreading".
export const PAPER_TYPES: Record<OrderType, PaperType[]> = {
  writing: WRITING_PAPERS,
  editing: WRITING_PAPERS.map((p) => ({ ...p, service: "proofreading" })),
};

/** Paper types split into ungrouped items and named groups, for <optgroup>. */
export function groupedPaperTypes(type: OrderType) {
  const groups: { label: string | null; items: PaperType[] }[] = [];
  for (const p of PAPER_TYPES[type]) {
    const label = p.group ?? null;
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(p);
    else groups.push({ label, items: [p] });
  }
  return groups;
}

export const POPULAR_PAPER_TYPES = ["essay", "assignment", "research-paper", "dissertation"];

export const LEVELS = [
  { value: "high-school", label: "High school", factor: 0.9 },
  { value: "undergraduate", label: "Undergraduate", factor: 1 },
  { value: "masters", label: "Master's", factor: 1.2 },
  { value: "phd", label: "PhD", factor: 1.45 },
];

// Deadlines from slowest to fastest. `hours` is used to set the due date.
export const DEADLINES = [
  { value: "14d", label: "14 days", hours: 336, factor: 1 },
  { value: "7d", label: "7 days", hours: 168, factor: 1.1 },
  { value: "3d", label: "3 days", hours: 72, factor: 1.25 },
  { value: "48h", label: "48 hours", hours: 48, factor: 1.45 },
  { value: "24h", label: "24 hours", hours: 24, factor: 1.6 },
];

export const SUBJECTS = [
  "Business & Management",
  "Nursing & Healthcare",
  "Law",
  "Education",
  "Psychology",
  "Sociology",
  "Economics",
  "Finance & Accounting",
  "Marketing",
  "Computer Science & IT",
  "Engineering",
  "Biology",
  "Chemistry",
  "Environmental Science",
  "History",
  "Political Science",
  "Philosophy",
  "English & Literature",
  "Arts & Design",
  "Other",
];

export const POPULAR_SUBJECTS = [
  "Business & Management",
  "Nursing & Healthcare",
  "Law",
  "Education",
];

// Languages the paper can be written in. English is the default.
export const LANGUAGES = [
  { value: "english", label: "English" },
  { value: "french", label: "French" },
  { value: "german", label: "German" },
  { value: "spanish", label: "Spanish" },
  { value: "italian", label: "Italian" },
  { value: "portuguese", label: "Portuguese" },
  { value: "dutch", label: "Dutch" },
  { value: "other", label: "Other" },
];

export const DEFAULT_LANGUAGE = "english";

// Citation styles offered on the order form. "any" lets the writer match
// whatever the brief requires.
export const CITATION_STYLES = [
  { value: "any", label: "Not sure / writer decides" },
  { value: "apa", label: "APA" },
  { value: "mla", label: "MLA" },
  { value: "harvard", label: "Harvard" },
  { value: "chicago", label: "Chicago / Turabian" },
  { value: "vancouver", label: "Vancouver" },
  { value: "ieee", label: "IEEE" },
  { value: "oscola", label: "OSCOLA" },
  { value: "other", label: "Other" },
];

export const DEFAULT_CITATION_STYLE = "any";

// Writer tier the student can request. Higher tiers add a premium to the
// price (applied as a multiplier in calculatePrice).
export const WRITER_TIERS = [
  {
    value: "standard",
    label: "Best available",
    factor: 1,
    badge: "Same price",
    note: "The next qualified expert in your subject picks up your order.",
  },
  {
    value: "premium",
    label: "Premium",
    factor: 1.3,
    badge: "+30%",
    note: "A highly rated writer with strong reviews in your field.",
  },
  {
    value: "top",
    label: "Top 10",
    factor: 1.5,
    badge: "+50%",
    note: "One of our top-ranked writers, hand-picked for your order.",
  },
];

export const DEFAULT_WRITER_TIER = "standard";

export function writerFactor(tier: string | null | undefined) {
  return WRITER_TIERS.find((t) => t.value === tier)?.factor ?? 1;
}

export const MAX_PAGES = 200;

export function wordsFor(pages: number, singleSpaced = false) {
  return pages * WORDS_PER_PAGE * (singleSpaced ? 2 : 1);
}

/** Pick the urgency multiplier for a deadline given in hours from now. */
export function deadlineFactorForHours(hours: number) {
  // Fastest tier whose window still covers the requested time.
  const tiers = [...DEADLINES].sort((a, b) => a.hours - b.hours);
  for (const t of tiers) if (hours <= t.hours) return t.factor;
  return DEADLINES[0].factor;
}

export function calculatePrice({
  type,
  level,
  pages,
  singleSpaced = false,
  deadlineFactor,
  writerTier,
}: {
  type: OrderType;
  level: string;
  pages: number;
  singleSpaced?: boolean;
  deadlineFactor: number;
  /** Writer tier value; adds a premium for Premium / Top 10. */
  writerTier?: string;
}) {
  const levelFactor = LEVELS.find((l) => l.value === level)?.factor ?? 1;
  const effectivePages = pages * (singleSpaced ? 2 : 1);
  const wFactor = writerFactor(writerTier ?? DEFAULT_WRITER_TIER);
  const full =
    Math.round(
      BASE_PRICE_PER_PAGE[type] * effectivePages * levelFactor * deadlineFactor * wFactor * 100,
    ) / 100;
  const discounted =
    FIRST_ORDER_DISCOUNT > 0
      ? Math.round(full * (1 - FIRST_ORDER_DISCOUNT) * 100) / 100
      : full;
  return { full, price: discounted };
}

export function formatMoney(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function findPaperType(type: OrderType, value: string | null | undefined) {
  return PAPER_TYPES[type].find((p) => p.value === value) ?? PAPER_TYPES[type][0];
}
