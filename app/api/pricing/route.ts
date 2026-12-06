import { NextResponse } from "next/server";
import { getPrices } from "@/lib/pricingStore";

export const dynamic = "force-dynamic";

/** Public: current per-page prices for the calculator and order form. */
export async function GET() {
  const { prices, source } = await getPrices();
  return NextResponse.json(
    { prices, source },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300" } },
  );
}
