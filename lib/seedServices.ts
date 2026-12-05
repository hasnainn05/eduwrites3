import Service from "@/models/service-model";
import ServiceCategory from "@/models/service-category-model";
import CurrencyConfig from "@/models/currency-config-model";
import { SERVICES } from "@/lib/services";
import { BASE_PRICE_PER_PAGE, LEVELS } from "@/lib/orderPricing";

/**
 * Map the current hardcoded pricing engine onto the new per-level model so the
 * admin starts with today's real prices. Today every listed service is a
 * "writing" service priced per page; the per-level price is the writing base
 * rate scaled by that level's factor.
 */
function seededPricing() {
  const base = BASE_PRICE_PER_PAGE.writing;
  const factor = (value: string) =>
    LEVELS.find((l) => l.value === value)?.factor ?? 1;
  const round = (n: number) => Math.round(n * 100) / 100;

  return {
    school: { enabled: true, amount: round(base * factor("high-school")) },
    undergraduate: { enabled: true, amount: round(base * factor("undergraduate")) },
    masters: { enabled: true, amount: round(base * factor("masters")) },
    phd: { enabled: true, amount: round(base * factor("phd")) },
  };
}

/** Default rush-delivery surcharges, mirroring the current deadline tiers. */
const DEFAULT_RUSH = [
  { label: "7 days", hours: 168, surchargePct: 10, active: true },
  { label: "3 days", hours: 72, surchargePct: 25, active: true },
  { label: "48 hours", hours: 48, surchargePct: 45, active: true },
  { label: "24 hours", hours: 24, surchargePct: 60, active: true },
];

/**
 * Seed services, the default category and the base currency the first time the
 * admin panel is opened. Idempotent: does nothing once services exist.
 */
export async function ensureSeeded() {
  // Base currency (USD).
  const currencyCount = await CurrencyConfig.estimatedDocumentCount();
  if (currencyCount === 0) {
    await CurrencyConfig.create({
      code: "USD",
      name: "US Dollar",
      symbol: "$",
      rateToBase: 1,
      isBase: true,
      isActive: true,
      displayOrder: 0,
    });
  }

  const serviceCount = await Service.estimatedDocumentCount();
  if (serviceCount > 0) return;

  // Default category.
  let category = await ServiceCategory.findOne({ slug: "academic-writing" });
  if (!category) {
    category = await ServiceCategory.create({
      name: "Academic Writing",
      slug: "academic-writing",
      description: "Written-from-scratch academic work.",
      displayOrder: 0,
      isActive: true,
    });
  }

  const pricing = seededPricing();

  const docs = SERVICES.map((s, i) => ({
    name: s.name,
    slug: s.slug,
    description: s.intro,
    h1: s.h1,
    category: category!._id,
    languages: ["English"],
    displayOrder: i,
    isActive: true,
    isVisibleOnSite: true,
    isArchived: false,
    pricingMethod: "per_page",
    currency: "USD",
    pricing,
    rules: {
      minOrderQuantity: 1,
      minPageCount: 1,
      rushSurcharges: DEFAULT_RUSH,
      discounts: [],
      promo: { active: false },
      languagePricing: [],
      countryPricing: [],
    },
  }));

  await Service.insertMany(docs);
}
