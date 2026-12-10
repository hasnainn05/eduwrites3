// Bank transfer payments (to the business's own account, e.g. Wise). The
// account details are entered by a super admin in Admin → Settings and kept
// in the database, not in this (public) code. Two accounts: pounds (GBP) and
// euros (EUR). £ orders and $ orders go to the GBP account ($ converted to £
// at today's rate); € orders go to the EUR account.
import { getDB, nowIso } from "@/lib/db";

/** One bank account, field by field, so the student sees what each number is. */
export type BankAccount = {
  holder: string;
  /** UK only (GBP account). */
  sortCode: string;
  accountNumber: string;
  iban: string;
  bic: string;
  /** Bank name and address, as the bank shows them. */
  bank: string;
};

export type BankSettings = { enabled: boolean; gbp: BankAccount; eur: BankAccount };

export const BANK_FIELDS = ["holder", "sortCode", "accountNumber", "iban", "bic", "bank"] as const;
export const BANK_FIELD_MAX = 300;

const EMPTY_ACCOUNT: BankAccount = { holder: "", sortCode: "", accountNumber: "", iban: "", bic: "", bank: "" };
export const EMPTY_BANK: BankSettings = { enabled: false, gbp: { ...EMPTY_ACCOUNT }, eur: { ...EMPTY_ACCOUNT } };

/** Receipts per upload, and their size. */
export const MAX_RECEIPT_FILES = 5;

/**
 * Earlier the details were one block of text. Read it line by line into
 * fields: 6 digits = sort code, 8 digits = account number, a country code and
 * digits = IBAN, an 8 or 11 letter code = BIC; the first other line is the
 * account holder and the rest is the bank. Labels ("IBAN: …") are dropped.
 */
function fromText(text: string): BankAccount {
  const a: BankAccount = { ...EMPTY_ACCOUNT };
  const rest: string[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/^[^:]{1,30}:\s*/, "").trim();
    if (!line) continue;
    const compact = line.replace(/[\s-]/g, "");
    if (!a.sortCode && /^\d{6}$/.test(compact)) a.sortCode = line;
    else if (!a.accountNumber && /^\d{8}$/.test(compact)) a.accountNumber = line;
    else if (!a.iban && /^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/i.test(compact)) a.iban = line;
    else if (!a.bic && /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(compact)) a.bic = line;
    else if (!a.holder) a.holder = line;
    else rest.push(line);
  }
  a.bank = rest.map((l) => l.replace(/[,\s]+$/, "")).join(", ");
  return a;
}

function account(v: unknown): BankAccount {
  if (typeof v === "string") return fromText(v);
  const o = (v ?? {}) as Partial<Record<keyof BankAccount, unknown>>;
  const a = { ...EMPTY_ACCOUNT };
  for (const f of BANK_FIELDS) a[f] = String(o[f] ?? "").trim().slice(0, BANK_FIELD_MAX);
  return a;
}

/** Is there enough for a student to pay into this account? */
export const accountUsable = (a: BankAccount) =>
  Boolean(a.holder && (a.iban || (a.sortCode && a.accountNumber)));

export async function getBankSettings(): Promise<BankSettings> {
  try {
    const db = await getDB();
    const row = await db.prepare(`SELECT value FROM settings WHERE key = 'bank_transfer'`).first<{ value: string }>();
    if (!row) return EMPTY_BANK;
    const v = JSON.parse(row.value) as { enabled?: unknown; gbp?: unknown; eur?: unknown };
    return { enabled: Boolean(v.enabled), gbp: account(v.gbp), eur: account(v.eur) };
  } catch (e) {
    console.error("Couldn't load bank transfer settings:", e instanceof Error ? e.message : e);
    return EMPTY_BANK;
  }
}

export async function saveBankSettings(s: BankSettings, updatedBy?: string) {
  const db = await getDB();
  const clean: BankSettings = { enabled: s.enabled, gbp: account(s.gbp), eur: account(s.eur) };
  // The EUR account has no UK sort code / account number.
  clean.eur.sortCode = "";
  clean.eur.accountNumber = "";
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES ('bank_transfer', ?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
    )
    .bind(JSON.stringify(clean), updatedBy ?? null, nowIso())
    .run();
  return clean;
}

/** Which account an order in this currency is paid into. */
export const bankCurrencyFor = (currency: string): "GBP" | "EUR" => (currency === "EUR" ? "EUR" : "GBP");

/** The account an order in this currency is paid into, or null when bank transfer isn't offered. */
export function bankAccountFor(s: BankSettings, currency: string): BankAccount | null {
  if (!s.enabled) return null;
  const a = bankCurrencyFor(currency) === "EUR" ? s.eur : s.gbp;
  return accountUsable(a) ? a : null;
}
