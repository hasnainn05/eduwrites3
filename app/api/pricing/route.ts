import { NextResponse } from "next/server";
import { getPrices } from "@/lib/pricingStore";
import { currencyForRequest } from "@/lib/currency";
import { bankDetailsFor, getBankSettings } from "@/lib/bankTransfer";
import { stripeEnabled } from "@/lib/stripe";

export const dynamic = "force-dynamic";

/**
 * Public: per-page prices, the currency to show them in for this visitor,
 * and which ways to pay are on (card through Stripe, bank transfer). The
 * bank details themselves are only given out for an order.
 */
export async function GET(req: Request) {
  const [{ prices, source }, bank] = await Promise.all([getPrices(), getBankSettings()]);
  const currency = currencyForRequest(req);
  return NextResponse.json(
    { prices, source, currency, payments: { card: stripeEnabled(), bank: Boolean(bankDetailsFor(bank, currency)) } },
    // The currency depends on the visitor's country, so only the browser may cache it.
    { headers: { "Cache-Control": "private, max-age=60" } },
  );
}
