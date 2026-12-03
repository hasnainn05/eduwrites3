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
  { value: "editing", label: "Editing" },
];

// `service` matches the service slugs used across the site and stored on orders.
export const PAPER_TYPES: Record<
  OrderType,
  { value: string; label: string; service: string }[]
> = {
  writing: [
    { value: "essay", label: "Essay", service: "essay" },
    { value: "admission-essay", label: "Admission / scholarship essay", service: "essay" },
    { value: "personal-statement", label: "Personal statement", service: "essay" },
    { value: "research-paper", label: "Research paper", service: "research" },
    { value: "assignment", label: "Assignment", service: "assignment" },
    { value: "coursework", label: "Coursework", service: "assignment" },
    { value: "homework", label: "Homework", service: "assignment" },
    { value: "case-study", label: "Case study", service: "assignment" },
    { value: "discussion-post", label: "Discussion post", service: "assignment" },
    { value: "lab-report", label: "Lab report", service: "assignment" },
    { value: "capstone-project", label: "Capstone project", service: "assignment" },
    { value: "speech", label: "Speech / presentation", service: "assignment" },
    { value: "report", label: "Report", service: "research" },
    { value: "book-report", label: "Book report / review", service: "research" },
    { value: "annotated-bibliography", label: "Annotated bibliography", service: "research" },
    { value: "literature-review", label: "Literature review", service: "research" },
    { value: "methodology", label: "Methodology", service: "research" },
    { value: "research-proposal", label: "Research proposal", service: "research" },
    { value: "term-paper", label: "Term paper", service: "research" },
    { value: "thesis", label: "Thesis", service: "thesis" },
    { value: "dissertation", label: "Dissertation", service: "dissertation" },
    { value: "dissertation-chapter", label: "Dissertation chapter", service: "dissertation" },
    { value: "other", label: "Other", service: "essay" },
  ],
  editing: [
    { value: "essay", label: "Essay", service: "proofreading" },
    { value: "research-paper", label: "Research paper", service: "proofreading" },
    { value: "assignment", label: "Assignment", service: "proofreading" },
    { value: "thesis", label: "Thesis", service: "proofreading" },
    { value: "dissertation", label: "Dissertation", service: "proofreading" },
    { value: "other", label: "Other", service: "proofreading" },
  ],
};

export const POPULAR_PAPER_TYPES = ["essay", "research-paper", "assignment", "dissertation"];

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
}: {
  type: OrderType;
  level: string;
  pages: number;
  singleSpaced?: boolean;
  deadlineFactor: number;
}) {
  const levelFactor = LEVELS.find((l) => l.value === level)?.factor ?? 1;
  const effectivePages = pages * (singleSpaced ? 2 : 1);
  const full =
    Math.round(
      BASE_PRICE_PER_PAGE[type] * effectivePages * levelFactor * deadlineFactor * 100,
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
