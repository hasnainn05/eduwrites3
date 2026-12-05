// Shared, framework-free constants for services & pricing. Safe to import in
// both server (models, API) and client (admin UI) code — no mongoose here.

export const ACADEMIC_LEVELS = ["school", "undergraduate", "masters", "phd"] as const;
export type AcademicLevel = (typeof ACADEMIC_LEVELS)[number];

export const ACADEMIC_LEVEL_LABELS: Record<AcademicLevel, string> = {
  school: "School",
  undergraduate: "Undergraduate",
  masters: "Master's",
  phd: "PhD",
};

export const PRICING_METHODS = ["per_page", "per_word", "fixed", "custom_quote"] as const;
export type PricingMethod = (typeof PRICING_METHODS)[number];

export const PRICING_METHOD_LABELS: Record<PricingMethod, string> = {
  per_page: "Per page",
  per_word: "Per word",
  fixed: "Fixed price",
  custom_quote: "Custom quotation",
};

/** The unit a pricing method charges by (for labels/inputs). */
export const PRICING_METHOD_UNIT: Record<PricingMethod, string> = {
  per_page: "page",
  per_word: "word",
  fixed: "order",
  custom_quote: "",
};
