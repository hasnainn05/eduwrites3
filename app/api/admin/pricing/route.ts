import { NextResponse } from "next/server";
import { z } from "zod";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { LEVELS } from "@/lib/orderPricing";
import { getPrices, savePrices } from "@/lib/pricingStore";

export const dynamic = "force-dynamic";

export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await getPrices());
});

const price = z.coerce.number().positive("Prices must be above 0.").max(1000, "Prices must be $1,000 or less.");
const row = z.object(Object.fromEntries(LEVELS.map((l) => [l.value, price])) as Record<string, typeof price>);
const dataAnalysis = z.object({
  base: z.coerce.number().positive("The data analysis price must be above 0.").max(100_000),
  extraPerPage: z.coerce.number().min(0, "The extra page price can't be negative.").max(1000),
  maxRush: z.coerce.number().min(0, "The rush increase can't be negative.").max(5, "The rush increase can be at most 500%."),
});
const schema = z.object({
  prices: z.object({ writing: row, editing: row, dataAnalysis: dataAnalysis.optional(), publication: price.optional() }),
});

export const PUT = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid prices" }, { status: 400 });
  }
  const round = (n: number) => Math.round(n * 100) / 100;
  const current = (await getPrices()).prices;
  const da = parsed.data.prices.dataAnalysis ?? current.dataAnalysis;
  const prices = {
    writing: Object.fromEntries(Object.entries(parsed.data.prices.writing).map(([k, v]) => [k, round(v)])),
    editing: Object.fromEntries(Object.entries(parsed.data.prices.editing).map(([k, v]) => [k, round(v)])),
    dataAnalysis: { base: round(da.base), extraPerPage: round(da.extraPerPage), maxRush: Math.round(da.maxRush * 1000) / 1000 },
    publication: round(parsed.data.prices.publication ?? current.publication),
  };
  return NextResponse.json(await savePrices(prices as never, admin.email));
});
