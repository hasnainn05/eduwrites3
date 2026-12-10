// Today's exchange rate, for showing a bank transfer amount in the currency
// of the account it goes to (e.g. a $ order paid into the GBP account).
// Rates come from public European Central Bank data (no key needed) and are
// kept in the settings table for 12 hours; the last known rate is used if
// the source can't be reached.
import { getDB, nowIso } from "@/lib/db";

const FRESH_MS = 12 * 60 * 60 * 1000;

type Saved = { rate: number; at: string };

async function fetchRate(from: string, to: string): Promise<number | null> {
  const sources = [
    async () => {
      const r = await fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`);
      return r.ok ? Number(((await r.json()) as { rates?: Record<string, number> }).rates?.[to]) : NaN;
    },
    async () => {
      const r = await fetch(`https://open.er-api.com/v6/latest/${from}`);
      return r.ok ? Number(((await r.json()) as { rates?: Record<string, number> }).rates?.[to]) : NaN;
    },
  ];
  for (const source of sources) {
    try {
      const rate = await source();
      if (Number.isFinite(rate) && rate > 0) return rate;
    } catch {
      // try the next source
    }
  }
  return null;
}

/** How many `to` one `from` buys today, or null if no rate is known at all. */
export async function exchangeRate(from: string, to: string): Promise<number | null> {
  if (from === to) return 1;
  const key = `fx_${from}_${to}`;
  const db = await getDB();
  const row = await db.prepare(`SELECT value FROM settings WHERE key = ?`).bind(key).first<{ value: string }>();
  const saved = row ? (JSON.parse(row.value) as Saved) : null;
  if (saved && Date.now() - Date.parse(saved.at) < FRESH_MS) return saved.rate;
  const rate = await fetchRate(from, to);
  if (rate === null) return saved?.rate ?? null;
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES (?, ?, 'exchange-rate', ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    )
    .bind(key, JSON.stringify({ rate, at: nowIso() } satisfies Saved), nowIso())
    .run();
  return rate;
}

/** An amount converted at today's rate, rounded up to the next penny/cent. */
export async function convert(amount: number, from: string, to: string) {
  const rate = await exchangeRate(from, to);
  return rate === null ? null : Math.ceil(amount * rate * 100) / 100;
}
