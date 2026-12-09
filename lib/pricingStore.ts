// Server-only access to the saved price table, with safe defaults.
import { getDB, nowIso } from "@/lib/db";
import { DEFAULT_PRICES, normalizePrices, type PriceTable } from "@/lib/orderPricing";

export async function getPrices(): Promise<{ prices: PriceTable; source: "db" | "default"; updatedAt?: string }> {
  try {
    const db = await getDB();
    const row = await db
      .prepare(`SELECT value, updated_at FROM settings WHERE key = 'prices'`)
      .first<{ value: string; updated_at: string }>();
    if (row) return { prices: normalizePrices(JSON.parse(row.value)), source: "db", updatedAt: row.updated_at };
  } catch (e) {
    console.error("Couldn't load prices, using defaults:", e instanceof Error ? e.message : e);
  }
  return { prices: DEFAULT_PRICES, source: "default" };
}

export async function savePrices(prices: PriceTable, updatedBy?: string) {
  const db = await getDB();
  const updatedAt = nowIso();
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES ('prices', ?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
    )
    .bind(JSON.stringify(prices), updatedBy ?? null, updatedAt)
    .run();
  return { prices: normalizePrices(prices), updatedAt };
}
