// Server-only access to the saved price table, with safe defaults.
import { connectDB } from "@/lib/db";
import Pricing from "@/models/pricing-model";
import { DEFAULT_PRICES, normalizePrices, type PriceTable } from "@/lib/orderPricing";

export async function getPrices(): Promise<{ prices: PriceTable; source: "db" | "default"; updatedAt?: string }> {
  try {
    await connectDB();
    const doc = await Pricing.findOne({ key: "default" }).lean<{ prices: unknown; updatedAt?: Date }>();
    if (doc) return { prices: normalizePrices(doc.prices), source: "db", updatedAt: doc.updatedAt?.toISOString() };
  } catch (e) {
    console.error("Couldn't load prices, using defaults:", e);
  }
  return { prices: DEFAULT_PRICES, source: "default" };
}

export async function savePrices(prices: PriceTable, updatedBy?: string) {
  await connectDB();
  const doc = await Pricing.findOneAndUpdate(
    { key: "default" },
    { prices, updatedBy },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  return { prices: normalizePrices(doc.prices), updatedAt: doc.updatedAt?.toISOString() as string | undefined };
}
