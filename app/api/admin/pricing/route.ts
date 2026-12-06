import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { LEVELS } from "@/lib/orderPricing";
import { getPrices, savePrices } from "@/lib/pricingStore";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  return NextResponse.json(await getPrices());
}

const price = z.coerce.number().positive("Prices must be above 0.").max(1000, "Prices must be $1,000 or less.");
const row = z.object(Object.fromEntries(LEVELS.map((l) => [l.value, price])) as Record<string, typeof price>);
const schema = z.object({ prices: z.object({ writing: row, editing: row }) });

export async function PUT(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid prices" }, { status: 400 });
  }
  const round = (n: number) => Math.round(n * 100) / 100;
  const prices = {
    writing: Object.fromEntries(Object.entries(parsed.data.prices.writing).map(([k, v]) => [k, round(v)])),
    editing: Object.fromEntries(Object.entries(parsed.data.prices.editing).map(([k, v]) => [k, round(v)])),
  };
  return NextResponse.json(await savePrices(prices, admin.email));
}
