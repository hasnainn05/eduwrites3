// Single source of truth for order options and pricing. Used by the price
// calculator (home + service pages) and the order form, so both always agree.
//
// To change prices, edit the per-page rates and the multipliers below.

export type OrderType = "writing" | "editing";

export const WORDS_PER_PAGE = 275; // double-spaced

// Price for one double-spaced page (275 words) at Undergraduate level,
// 14-day deadline. Single-spaced pages count as two pages.
const BASE_PRICE_PER_PAGE: Record<OrderType, number> = {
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

/** Data analysis: one option for every kind of analysis, at the package price. */
const DATA_ANALYSIS_PAPERS: PaperType[] = [
  {
    value: "data-analysis",
    label: "Data analysis (interviews, SPSS, Stata, R, Python, NVivo, Excel…)",
    service: "data-analysis",
  },
];

export const isDataAnalysisPaper = (value?: string | null) => !!value && value.startsWith("data-analysis");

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
  ...DATA_ANALYSIS_PAPERS,
  { value: "thesis", label: "Thesis (full)", service: "thesis" },
  { value: "dissertation", label: "Dissertation (full)", service: "dissertation" },
  ...chapters("thesis", "Thesis"),
  ...chapters("dissertation", "Dissertation"),
  { value: "other", label: "Other", service: "essay" },
];

// Editing covers the same documents; every editing order is "proofreading".
export const PAPER_TYPES: Record<OrderType, PaperType[]> = {
  writing: WRITING_PAPERS,
  // (Data analysis is writing only: there is nothing to proofread.)
  editing: WRITING_PAPERS.filter((p) => !isDataAnalysisPaper(p.value)).map((p) => ({ ...p, service: "proofreading" })),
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

/** Offered for data analysis only: its standard time for more than 50 pages. */
export const LONG_DEADLINE = { value: "30d", label: "30 days", hours: 720, factor: 1 };

/** The deadline presets to offer (data analysis adds 30 days). */
export const deadlinePresets = (dataAnalysis: boolean) => (dataAnalysis ? [LONG_DEADLINE, ...DEADLINES] : DEADLINES);

/** The preset matching data analysis's standard delivery for a length. */
export const dataAnalysisPreset = (pages: number) => `${dataAnalysisDays(pages)}d`;

// Fields of study on the order form (shown sorted by name in each language,
// with "Other" last; "Other" lets the student type their own).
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
  "Agriculture",
  "Anthropology",
  "Archaeology",
  "Architecture",
  "Artificial Intelligence & Machine Learning",
  "Astronomy & Astrophysics",
  "Aviation",
  "Biochemistry",
  "Biomedical Science",
  "Business Analytics",
  "Chemical Engineering",
  "Civil Engineering",
  "Classics",
  "Communications & Media",
  "Criminology",
  "Cybersecurity",
  "Data Science & Statistics",
  "Dentistry",
  "Earth Sciences & Geology",
  "Electrical & Electronic Engineering",
  "Entrepreneurship",
  "Fashion",
  "Film & Theatre Studies",
  "Gender Studies",
  "Geography",
  "Health & Social Care",
  "Hospitality & Tourism",
  "Human Resources",
  "International Relations",
  "Journalism",
  "Languages & Linguistics",
  "Mathematics",
  "Mechanical Engineering",
  "Medicine",
  "Midwifery",
  "Music",
  "Neuroscience",
  "Nutrition & Dietetics",
  "Pharmacy & Pharmacology",
  "Physics",
  "Physiotherapy",
  "Project Management",
  "Public Administration",
  "Public Health",
  "Real Estate",
  "Religion & Theology",
  "Social Work",
  "Software Engineering",
  "Sports Science",
  "Supply Chain & Logistics",
  "Urban Planning",
  "Veterinary Science",
  "Other",
];

export const POPULAR_SUBJECTS = ["Business & Management", "Nursing & Healthcare", "Law", "Education"];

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

function writerFactor(tier: string | null | undefined) {
  return WRITER_TIERS.find((t) => t.value === tier)?.factor ?? 1;
}

/** A sanity limit, not a business rule: high enough for any real order. */
export const MAX_PAGES = 10_000;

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

/**
 * Data analysis is priced as a package: `base` covers the analysis and up
 * to DATA_ANALYSIS_INCLUDED_PAGES (30) pages of write-up; each page above
 * that adds `extraPerPage`. The standard delivery time depends on the
 * length (see dataAnalysisDays); asking for it sooner adds up to `maxRush`
 * (0.5 = +50% for the fastest possible delivery). Editable in Admin > Pricing.
 */
export interface DataAnalysisPrices {
  base: number;
  extraPerPage: number;
  maxRush: number;
}
export const DATA_ANALYSIS_INCLUDED_PAGES = 30;
export const DEFAULT_DATA_ANALYSIS: DataAnalysisPrices = { base: 200, extraPerPage: 2, maxRush: 0.5 };

/** Standard delivery time for a data analysis order: 30 pages → 7 days, 50 → 14, more → 30. */
export function dataAnalysisDays(pages: number) {
  if (pages <= 30) return 7;
  if (pages <= 50) return 14;
  return 30;
}

/** Faster than standard costs more, up to +maxRush when it is almost immediate. */
export function dataAnalysisRushFactor(hours: number, pages: number, maxRush: number) {
  const standard = dataAnalysisDays(pages) * 24;
  if (hours >= standard) return 1;
  return 1 + maxRush * (1 - Math.max(hours, 0) / standard);
}

/** Price per double-spaced page (275 words) at a 14-day deadline, by order
 *  type and academic level, plus the data analysis package. Editable in
 *  Admin > Pricing; these are the defaults used until prices are saved. */
export type PriceTable = Record<OrderType, Record<string, number>> & { dataAnalysis: DataAnalysisPrices };

const round2 = (n: number) => Math.round(n * 100) / 100;

export const DEFAULT_PRICES: PriceTable = {
  writing: Object.fromEntries(LEVELS.map((l) => [l.value, round2(BASE_PRICE_PER_PAGE.writing * l.factor)])),
  editing: Object.fromEntries(LEVELS.map((l) => [l.value, round2(BASE_PRICE_PER_PAGE.editing * l.factor)])),
  dataAnalysis: DEFAULT_DATA_ANALYSIS,
};

/** Fill any missing or invalid cells from the defaults. */
export function normalizePrices(input: unknown): PriceTable {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, Record<string, unknown>>;
  const out = { writing: {}, editing: {}, dataAnalysis: { ...DEFAULT_DATA_ANALYSIS } } as PriceTable;
  for (const type of ["writing", "editing"] as OrderType[]) {
    for (const l of LEVELS) {
      const v = Number(src?.[type]?.[l.value]);
      out[type][l.value] = Number.isFinite(v) && v > 0 ? round2(v) : DEFAULT_PRICES[type][l.value];
    }
  }
  const da = (src?.dataAnalysis ?? {}) as Record<string, unknown>;
  for (const k of ["base", "extraPerPage", "maxRush"] as const) {
    const v = Number(da[k]);
    if (Number.isFinite(v) && v >= 0) out.dataAnalysis[k] = k === "maxRush" ? Math.min(v, 5) : round2(v);
  }
  return out;
}

export function calculatePrice({
  type,
  level,
  pages,
  singleSpaced = false,
  deadlineFactor,
  writerTier,
  prices,
  dataAnalysis = false,
  hours,
}: {
  type: OrderType;
  level: string;
  pages: number;
  singleSpaced?: boolean;
  deadlineFactor: number;
  /** Writer tier value; adds a premium for Premium / Top 10. */
  writerTier?: string;
  /** Per-page prices from Admin > Pricing (defaults if omitted). */
  prices?: PriceTable;
  /** A data analysis order: package price instead of per page. */
  dataAnalysis?: boolean;
  /** Hours until the deadline (data analysis rush pricing). */
  hours?: number;
}) {
  const table = prices ?? DEFAULT_PRICES;
  const effectivePages = pages * (singleSpaced ? 2 : 1);
  const wFactor = writerFactor(writerTier ?? DEFAULT_WRITER_TIER);
  if (dataAnalysis && type === "writing") {
    const da = table.dataAnalysis ?? DEFAULT_DATA_ANALYSIS;
    const extra = Math.max(0, effectivePages - DATA_ANALYSIS_INCLUDED_PAGES) * da.extraPerPage;
    const rush = dataAnalysisRushFactor(hours ?? dataAnalysisDays(effectivePages) * 24, effectivePages, da.maxRush);
    const full = Math.round((da.base + extra) * rush * wFactor * 100) / 100;
    const price = FIRST_ORDER_DISCOUNT > 0 ? Math.round(full * (1 - FIRST_ORDER_DISCOUNT) * 100) / 100 : full;
    return { full, price };
  }
  const perPage = table[type]?.[level] ?? DEFAULT_PRICES[type][level] ?? DEFAULT_PRICES[type].undergraduate;
  const full = Math.round(perPage * effectivePages * deadlineFactor * wFactor * 100) / 100;
  const discounted = FIRST_ORDER_DISCOUNT > 0 ? Math.round(full * (1 - FIRST_ORDER_DISCOUNT) * 100) / 100 : full;
  return { full, price: discounted };
}

/** "$48.00", "€48.00" or "£48.00" (the same number; only the currency sign changes). */
export function formatMoney(value: number, currency: "USD" | "EUR" | "GBP" | string = "USD") {
  const c = currency === "EUR" ? "EUR" : currency === "GBP" ? "GBP" : "USD";
  return value.toLocaleString(c === "EUR" ? "en-IE" : c === "GBP" ? "en-GB" : "en-US", { style: "currency", currency: c });
}

export function findPaperType(type: OrderType, value: string | null | undefined) {
  return PAPER_TYPES[type].find((p) => p.value === value) ?? PAPER_TYPES[type][0];
}
