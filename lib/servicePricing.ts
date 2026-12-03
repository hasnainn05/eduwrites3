// Server-side price calculation. This is the ONLY place a price is computed:
// the browser never decides the price, it only sends inputs (service, level,
// quantity, deadline …) and the server returns a validated breakdown.
//
// Currency is USD for now; the service carries a `currency` field so this can
// extend to other currencies without changing the call sites.

import type { AcademicLevel } from "@/lib/serviceConstants";

export interface QuoteInput {
  level: AcademicLevel;
  quantity: number; // pages or words, depending on pricingMethod
  deadlineHours?: number; // hours until the deadline, for rush surcharges
  language?: string;
  country?: string;
  orderDate?: Date; // for promo windows; defaults to now
}

export interface QuoteLine {
  label: string;
  amount: number; // signed USD amount (surcharge +, discount -)
}

export interface QuoteResult {
  ok: boolean;
  reason?: string; // set when ok=false (e.g. custom-quote required, below minimum)
  requiresCustomQuote?: boolean;
  currency: string;
  pricingMethod: string;
  level: AcademicLevel;
  quantity: number;
  unitPrice: number; // per page/word; 0 for fixed
  base: number; // before adjustments
  lines: QuoteLine[]; // surcharges & discounts, in order
  total: number; // final, validated price
  calculatedAt: string;
}

const round = (n: number) => Math.round(n * 100) / 100;

type ServiceLike = {
  currency?: string;
  pricingMethod: string;
  pricing: Record<
    AcademicLevel,
    { enabled?: boolean; amount?: number } | undefined
  >;
  rules?: {
    minOrderQuantity?: number;
    minPageCount?: number;
    rushSurcharges?: { label?: string; hours?: number; surchargePct?: number; active?: boolean }[];
    discounts?: {
      label?: string;
      type?: "percent" | "fixed";
      value?: number;
      minQuantity?: number;
      active?: boolean;
    }[];
    promo?: {
      active?: boolean;
      label?: string;
      type?: "percent" | "fixed";
      value?: number;
      startsAt?: Date | string | null;
      endsAt?: Date | string | null;
    };
    languagePricing?: { key?: string; label?: string; modifierPct?: number; active?: boolean }[];
    countryPricing?: { key?: string; label?: string; modifierPct?: number; active?: boolean }[];
  };
};

/**
 * Compute a validated quote for a service. Pure function over a plain service
 * object (lean document or form state), so both the API and the admin preview
 * use identical maths.
 */
export function computeQuote(service: ServiceLike, input: QuoteInput): QuoteResult {
  const currency = service.currency ?? "USD";
  const now = input.orderDate ?? new Date();
  const lines: QuoteLine[] = [];

  const result = (over: Partial<QuoteResult>): QuoteResult => ({
    ok: true,
    currency,
    pricingMethod: service.pricingMethod,
    level: input.level,
    quantity: input.quantity,
    unitPrice: 0,
    base: 0,
    lines,
    total: 0,
    calculatedAt: now.toISOString(),
    ...over,
  });

  // Custom quotation: no automatic price.
  if (service.pricingMethod === "custom_quote") {
    return result({ ok: false, requiresCustomQuote: true, reason: "This service is quoted on request." });
  }

  const levelPrice = service.pricing?.[input.level];
  if (!levelPrice || levelPrice.enabled === false) {
    return result({ ok: false, reason: "This academic level is not available for this service." });
  }

  const rules = service.rules ?? {};
  const quantity = Math.max(0, Number(input.quantity) || 0);

  // Fixed price ignores quantity entirely.
  if (service.pricingMethod === "fixed") {
    const base = round(levelPrice.amount ?? 0);
    const { total, out } = applyAdjustments(base, quantity, rules, input, now);
    out.forEach((l) => lines.push(l));
    return result({ unitPrice: 0, base, total: round(total) });
  }

  // Per-page / per-word: validate minimums first.
  const minQty = Math.max(
    rules.minOrderQuantity ?? 1,
    service.pricingMethod === "per_page" ? rules.minPageCount ?? 0 : 0
  );
  if (quantity < minQty) {
    return result({
      ok: false,
      reason:
        service.pricingMethod === "per_page"
          ? `Minimum order is ${minQty} page${minQty === 1 ? "" : "s"}.`
          : `Minimum order is ${minQty} unit${minQty === 1 ? "" : "s"}.`,
    });
  }

  const unitPrice = levelPrice.amount ?? 0;
  const base = round(unitPrice * quantity);
  const { total, out } = applyAdjustments(base, quantity, rules, input, now);
  out.forEach((l) => lines.push(l));

  return result({ unitPrice, base, total: round(total) });
}

function applyAdjustments(
  base: number,
  quantity: number,
  rules: NonNullable<ServiceLike["rules"]>,
  input: QuoteInput,
  now: Date
): { total: number; out: QuoteLine[] } {
  const out: QuoteLine[] = [];
  let total = base;

  // Rush surcharge: smallest matching deadline window wins.
  if (input.deadlineHours != null && rules.rushSurcharges?.length) {
    const match = rules.rushSurcharges
      .filter((r) => r.active !== false && typeof r.hours === "number")
      .filter((r) => input.deadlineHours! <= (r.hours as number))
      .sort((a, b) => (a.hours as number) - (b.hours as number))[0];
    if (match && match.surchargePct) {
      const amt = round((base * match.surchargePct) / 100);
      total += amt;
      out.push({ label: `Rush delivery (${match.label ?? `${match.hours}h`})`, amount: amt });
    }
  }

  // Language modifier.
  if (input.language && rules.languagePricing?.length) {
    const m = rules.languagePricing.find(
      (x) => x.active !== false && x.key?.toLowerCase() === input.language!.toLowerCase()
    );
    if (m && m.modifierPct) {
      const amt = round((base * m.modifierPct) / 100);
      total += amt;
      out.push({ label: m.label ?? `Language: ${input.language}`, amount: amt });
    }
  }

  // Country modifier.
  if (input.country && rules.countryPricing?.length) {
    const m = rules.countryPricing.find(
      (x) => x.active !== false && x.key?.toLowerCase() === input.country!.toLowerCase()
    );
    if (m && m.modifierPct) {
      const amt = round((base * m.modifierPct) / 100);
      total += amt;
      out.push({ label: m.label ?? `Region: ${input.country}`, amount: amt });
    }
  }

  // Volume discounts (largest qualifying minQuantity wins).
  if (rules.discounts?.length) {
    const d = rules.discounts
      .filter((x) => x.active !== false && quantity >= (x.minQuantity ?? 0))
      .sort((a, b) => (b.minQuantity ?? 0) - (a.minQuantity ?? 0))[0];
    if (d && d.value) {
      const amt = d.type === "fixed" ? d.value : round((base * d.value) / 100);
      total -= amt;
      out.push({ label: d.label ?? "Discount", amount: -amt });
    }
  }

  // Promotional pricing (time-boxed).
  const promo = rules.promo;
  if (promo?.active && promo.value) {
    const startOk = !promo.startsAt || new Date(promo.startsAt) <= now;
    const endOk = !promo.endsAt || new Date(promo.endsAt) >= now;
    if (startOk && endOk) {
      const amt = promo.type === "fixed" ? promo.value : round((base * promo.value) / 100);
      total -= amt;
      out.push({ label: promo.label ?? "Promotion", amount: -amt });
    }
  }

  return { total: Math.max(0, round(total)), out };
}
