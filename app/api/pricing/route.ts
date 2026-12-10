import { NextResponse } from "next/server";
import { getPrices } from "@/lib/pricingStore";
import { currencyForRequest } from "@/lib/currency";

export const dynamic = "force-dynamic";

/** Public: per-page prices, and the currency to show them in for this visitor. */
export async function GET(req: Request) {
  const { prices, source } = await getPrices();
  return NextResponse.json(
    { prices, source, currency: currencyForRequest(req) },
    // The currency depends on the visitor's country, so only the browser may cache it.
    { headers: { "Cache-Control": "private, max-age=60" } },
  );
}
