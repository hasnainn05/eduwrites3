import type { AcademicLevel, PricingMethod } from "@/lib/serviceConstants";

export interface LevelPrice {
  enabled: boolean;
  amount: number;
}

export interface RushSurcharge {
  label: string;
  hours: number;
  surchargePct: number;
  active: boolean;
}

export interface Discount {
  label: string;
  type: "percent" | "fixed";
  value: number;
  minQuantity: number;
  active: boolean;
}

export interface Promo {
  active: boolean;
  label?: string;
  type: "percent" | "fixed";
  value: number;
  startsAt?: string | null;
  endsAt?: string | null;
}

export interface Modifier {
  key: string;
  label?: string;
  modifierPct: number;
  active: boolean;
}

export interface ServiceRules {
  minOrderQuantity: number;
  minPageCount: number;
  rushSurcharges: RushSurcharge[];
  discounts: Discount[];
  promo: Promo;
  languagePricing: Modifier[];
  countryPricing: Modifier[];
}

export interface CategoryRef {
  _id: string;
  name: string;
  slug: string;
}

export interface ServiceDoc {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  h1?: string;
  category?: CategoryRef | string | null;
  languages: string[];
  displayOrder: number;
  isActive: boolean;
  isVisibleOnSite: boolean;
  isArchived: boolean;
  pricingMethod: PricingMethod;
  currency: string;
  pricing: Record<AcademicLevel, LevelPrice>;
  rules: ServiceRules;
  createdAt?: string;
  updatedAt?: string;
}

export interface Currency {
  _id: string;
  code: string;
  name?: string;
  symbol: string;
  rateToBase: number;
  isBase: boolean;
  isActive: boolean;
  displayOrder: number;
}

export interface PriceLog {
  _id: string;
  action: string;
  changedByName?: string;
  changedByEmail?: string;
  note?: string;
  before?: unknown;
  after?: unknown;
  createdAt: string;
}

/** A fresh service with sensible defaults for the "new service" form. */
export function emptyService(): ServiceDoc {
  const level: LevelPrice = { enabled: true, amount: 0 };
  return {
    _id: "",
    name: "",
    slug: "",
    description: "",
    h1: "",
    category: null,
    languages: ["English"],
    displayOrder: 0,
    isActive: true,
    isVisibleOnSite: true,
    isArchived: false,
    pricingMethod: "per_page",
    currency: "USD",
    pricing: {
      school: { ...level },
      undergraduate: { ...level },
      masters: { ...level },
      phd: { ...level },
    },
    rules: {
      minOrderQuantity: 1,
      minPageCount: 1,
      rushSurcharges: [],
      discounts: [],
      promo: { active: false, type: "percent", value: 0 },
      languagePricing: [],
      countryPricing: [],
    },
  };
}
