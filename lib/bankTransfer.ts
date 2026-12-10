// Bank transfer payments (to the business's own account, e.g. Wise). The
// account details are entered by a super admin in Admin → Settings and kept
// in the database, not in this (public) code. Two accounts: pounds (GBP) and
// euros (EUR). £ orders and $ orders go to the GBP account ($ converted to £
// at today's rate); € orders go to the EUR account.
import { getDB, nowIso } from "@/lib/db";

export type BankSettings = {
  enabled: boolean;
  /** Free text exactly as the bank shows it (account holder, numbers, bank name…). */
  gbp: string;
  eur: string;
};

export const EMPTY_BANK: BankSettings = { enabled: false, gbp: "", eur: "" };
export const BANK_DETAILS_MAX = 2000;

/** Receipts per upload, and their size. */
export const MAX_RECEIPT_FILES = 5;

export async function getBankSettings(): Promise<BankSettings> {
  try {
    const db = await getDB();
    const row = await db.prepare(`SELECT value FROM settings WHERE key = 'bank_transfer'`).first<{ value: string }>();
    if (!row) return EMPTY_BANK;
    const v = JSON.parse(row.value) as Partial<BankSettings>;
    return {
      enabled: Boolean(v.enabled),
      gbp: String(v.gbp ?? "").slice(0, BANK_DETAILS_MAX),
      eur: String(v.eur ?? "").slice(0, BANK_DETAILS_MAX),
    };
  } catch (e) {
    console.error("Couldn't load bank transfer settings:", e instanceof Error ? e.message : e);
    return EMPTY_BANK;
  }
}

export async function saveBankSettings(s: BankSettings, updatedBy?: string) {
  const db = await getDB();
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES ('bank_transfer', ?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
    )
    .bind(JSON.stringify(s), updatedBy ?? null, nowIso())
    .run();
}

/** Which account an order in this currency is paid into. */
export const bankCurrencyFor = (currency: string): "GBP" | "EUR" => (currency === "EUR" ? "EUR" : "GBP");

/** The account details for an order in this currency, or "" when bank transfer isn't offered. */
export function bankDetailsFor(s: BankSettings, currency: string) {
  if (!s.enabled) return "";
  return (bankCurrencyFor(currency) === "EUR" ? s.eur : s.gbp).trim();
}
