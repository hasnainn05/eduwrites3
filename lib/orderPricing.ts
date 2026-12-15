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
  { value: "30d", label: "30 days", hours: 720, factor: 1 },
  { value: "14d", label: "14 days", hours: 336, factor: 1 },
  { value: "7d", label: "7 days", hours: 168, factor: 1.1 },
  { value: "3d", label: "3 days", hours: 72, factor: 1.25 },
  { value: "48h", label: "48 hours", hours: 48, factor: 1.45 },
  { value: "24h", label: "24 hours", hours: 24, factor: 1.6 },
];

/** The deadline new orders start with. */
export const DEFAULT_DEADLINE = DEADLINES.find((d) => d.value === "14d")!;

/** The deadline presets to offer (the same for every order now). */
export const deadlinePresets = (_dataAnalysis = false) => DEADLINES;

/**
 * Large orders in a short time cost more, on the extra pages only. Each rule
 * covers deadlines of at least `minHours` (12 hours of slack, so a "30 days"
 * order placed a moment later still counts as 30 days): the first
 * `freePages` pages cost the normal price; every page above that costs
 * `percent` more. E.g. under 14 days: pages 1–50 normal, each page from 51
 * on +10%. Writing orders only (editing and data analysis are priced
 * differently).
 */
export const VOLUME_RULES = [
  // 30 days or more: 300 pages, plus 10 more for every day beyond (see
  // PAGES_PER_DAY_LONG): 600 at 60 days, 900 at 90 days…
  { minHours: 720 - 12, freePages: 300, percent: 10 }, // 30 days or more
  { minHours: 336 - 12, freePages: 100, percent: 10 }, // 14 days or more
  { minHours: 0, freePages: 50, percent: 10 }, // under 14 days
];

/**
 * The large-order surcharge for this many pages and hours until the
 * deadline: `pages` is what the order costs counted in normal-price pages
 * (each extra page counts 1.1), `topPercent` the surcharge on extra pages (0
 * when there are none) and `freePages` the pages at the normal price.
 */
/** For deadlines of 30 days or more, normal-price pages per day until the deadline. */
export const PAGES_PER_DAY_LONG = 10;

export function volumeSurcharge(pages: number, hours: number) {
  const rule = VOLUME_RULES.find((r) => hours >= r.minHours) ?? VOLUME_RULES[VOLUME_RULES.length - 1];
  // Longer deadlines allow more pages at the normal price (300 per month).
  const freePages =
    rule === VOLUME_RULES[0] ? Math.max(rule.freePages, Math.floor((hours + 12) / 24) * PAGES_PER_DAY_LONG) : rule.freePages;
  const extra = Math.max(0, pages - freePages);
  return {
    pages: Math.min(pages, freePages) + extra * (1 + rule.percent / 100),
    topPercent: extra > 0 ? rule.percent : 0,
    freePages,
  };
}

/** The preset matching data analysis's standard delivery for a length. */
export const dataAnalysisPreset = (pages: number) => `${dataAnalysisDays(pages)}d`;

// Fields of study on the order form: broad categories (shown sorted by name
// in each language, "Other" last). The student
// can add their specific field or research area in a separate, optional box.
// Earlier subject names stay in the dictionaries so old orders still show.
export const SUBJECTS = [
  "Business, Management & Economics",
  "Computer Science & Information Technology",
  "Engineering & Technology",
  "Medicine & Healthcare",
  "Psychology & Behavioural Sciences",
  "Law & Legal Studies",
  "Education & Teaching",
  "Social Sciences",
  "Natural Sciences",
  "Environmental & Agricultural Sciences",
  "Arts, Humanities & Literature",
  "Media, Communication & Journalism",
  "Architecture, Design & Planning",
  "Finance, Banking & Accounting",
  "Hospitality, Tourism & Events",
  "Agriculture, Food & Veterinary Studies",
  "Sports & Physical Education",
  "Mathematics, Statistics & Research Methods",
  "Public Administration & Government",
  "Other",
];

export const OTHER_SUBJECT = "Other";

export const POPULAR_SUBJECTS = [
  "Business, Management & Economics",
  "Medicine & Healthcare",
  "Law & Legal Studies",
  "Education & Teaching",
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

function writerFactor(tier: string | null | undefined) {
  return WRITER_TIERS.find((t) => t.value === tier)?.factor ?? 1;
}

/** A sanity limit, not a business rule: high enough for any real order. */
export const MAX_PAGES = 10_000;

/**
 * Line spacing. A page is priced by how much text it holds: double (2.0) is
 * the base page (275 words), 1.5 holds 1.5 times as much and single (1.0)
 * twice as much, so they cost that much more per page.
 */
export type LineSpacing = "single" | "onehalf" | "double";
export const LINE_SPACINGS: { value: LineSpacing; label: string; factor: number }[] = [
  { value: "single", label: "1.0", factor: 2 },
  { value: "onehalf", label: "1.5", factor: 1.5 },
  { value: "double", label: "2.0", factor: 1 },
];
export const DEFAULT_SPACING: LineSpacing = "double";
export const asSpacing = (v: unknown): LineSpacing =>
  v === "single" || v === "onehalf" || v === "double" ? v : DEFAULT_SPACING;
/** The translated hint for a spacing (calculator dictionary section). */
export const spacingHint = (c: { singleHint: string; onehalfHint: string; doubleHint: string }, s: LineSpacing) =>
  s === "single" ? c.singleHint : s === "onehalf" ? c.onehalfHint : c.doubleHint;
export const spacingFactor = (s: LineSpacing | undefined) => LINE_SPACINGS.find((x) => x.value === s)?.factor ?? 1;

export function wordsFor(pages: number, spacing: LineSpacing = DEFAULT_SPACING) {
  return Math.round(pages * WORDS_PER_PAGE * spacingFactor(spacing));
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
export type PriceTable = Record<OrderType, Record<string, number>> & {
  dataAnalysis: DataAnalysisPrices;
  /** Writing a research paper for publication: one price per page for every level. */
  publication: number;
};

/** The paper type with its own price per page (PriceTable.publication). */
export const PUBLICATION_PAPER = "research-publication";
export const DEFAULT_PUBLICATION_PRICE = 20;

const round2 = (n: number) => Math.round(n * 100) / 100;

export const DEFAULT_PRICES: PriceTable = {
  writing: Object.fromEntries(LEVELS.map((l) => [l.value, round2(BASE_PRICE_PER_PAGE.writing * l.factor)])),
  editing: Object.fromEntries(LEVELS.map((l) => [l.value, round2(BASE_PRICE_PER_PAGE.editing * l.factor)])),
  dataAnalysis: DEFAULT_DATA_ANALYSIS,
  publication: DEFAULT_PUBLICATION_PRICE,
};

/** Fill any missing or invalid cells from the defaults. */
export function normalizePrices(input: unknown): PriceTable {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, Record<string, unknown>>;
  const out = { writing: {}, editing: {}, dataAnalysis: { ...DEFAULT_DATA_ANALYSIS }, publication: DEFAULT_PUBLICATION_PRICE } as PriceTable;
  const pub = Number((input as Record<string, unknown> | null)?.publication);
  if (Number.isFinite(pub) && pub > 0) out.publication = round2(pub);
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
  spacing = DEFAULT_SPACING,
  deadlineFactor,
  writerTier,
  prices,
  dataAnalysis = false,
  hours,
  paper,
}: {
  /** Paper type value (research papers for publication have their own price). */
  paper?: string | null;
  type: OrderType;
  level: string;
  pages: number;
  spacing?: LineSpacing;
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
  const effectivePages = pages * spacingFactor(spacing);
  const wFactor = writerFactor(writerTier ?? DEFAULT_WRITER_TIER);
  if (dataAnalysis && type === "writing") {
    const da = table.dataAnalysis ?? DEFAULT_DATA_ANALYSIS;
    const extra = Math.max(0, effectivePages - DATA_ANALYSIS_INCLUDED_PAGES) * da.extraPerPage;
    const rush = dataAnalysisRushFactor(hours ?? dataAnalysisDays(effectivePages) * 24, effectivePages, da.maxRush);
    const full = Math.round((da.base + extra) * rush * wFactor * 100) / 100;
    const price = FIRST_ORDER_DISCOUNT > 0 ? Math.round(full * (1 - FIRST_ORDER_DISCOUNT) * 100) / 100 : full;
    return { full, price, volumePercent: 0, volumeFreePages: 0 };
  }
  const perPage =
    type === "writing" && paper === PUBLICATION_PAPER
      ? table.publication ?? DEFAULT_PUBLICATION_PRICE
      : table[type]?.[level] ?? DEFAULT_PRICES[type][level] ?? DEFAULT_PRICES[type].undergraduate;
  // Large writing orders in a short time: the extra pages cost more (VOLUME_RULES).
  const volume =
    type === "writing" && hours !== undefined
      ? volumeSurcharge(effectivePages, hours)
      : { pages: effectivePages, topPercent: 0, freePages: 0 };
  const full = Math.round(perPage * volume.pages * deadlineFactor * wFactor * 100) / 100;
  const discounted = FIRST_ORDER_DISCOUNT > 0 ? Math.round(full * (1 - FIRST_ORDER_DISCOUNT) * 100) / 100 : full;
  return { full, price: discounted, volumePercent: volume.topPercent, volumeFreePages: volume.freePages };
}

/** "$48.00", "€48.00" or "£48.00" (the same number; only the currency sign changes). */
export function formatMoney(value: number, currency: "USD" | "EUR" | "GBP" | string = "USD") {
  const c = currency === "EUR" ? "EUR" : currency === "GBP" ? "GBP" : "USD";
  return value.toLocaleString(c === "EUR" ? "en-IE" : c === "GBP" ? "en-GB" : "en-US", { style: "currency", currency: c });
}

export function findPaperType(type: OrderType, value: string | null | undefined) {
  return PAPER_TYPES[type].find((p) => p.value === value) ?? PAPER_TYPES[type][0];
}
