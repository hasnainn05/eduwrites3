// Server-only access to the Cloudflare bindings: the D1 database (DB) and the
// R2 file bucket (FILES).
//
// Tables are created on first use, so a fresh database works without running
// a migration step. To change the schema later, add a new entry to
// MIGRATIONS (never edit an old one): each runs once, in order, and the
// applied version is stored in the `meta` table.
import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Thrown when the app runs somewhere without a database (e.g. a Vercel preview). */
export class NoDatabaseError extends Error {
  constructor() {
    super("The database isn't available here.");
  }
}

async function env(): Promise<CloudflareEnv | null> {
  // On Cloudflare the adapter puts the request's context here.
  const live = (globalThis as Record<symbol, { env?: CloudflareEnv } | undefined>)[
    Symbol.for("__cloudflare-context__")
  ];
  if (live?.env) return live.env;
  // `next dev` uses local copies of the bindings. Anywhere else (e.g. a
  // Vercel preview) there is no database, and the site runs in demo mode.
  if (process.env.NODE_ENV !== "development") return null;
  try {
    const ctx = await getCloudflareContext({ async: true });
    return ctx.env as CloudflareEnv;
  } catch {
    return null;
  }
}

const MIGRATIONS: string[][] = [
  // 1 — initial schema
  [
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT,
      provider TEXT NOT NULL DEFAULT 'local',
      avatar TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      email_verified INTEGER NOT NULL DEFAULT 0,
      token_version INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS auth_tokens (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      purpose TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS auth_tokens_user ON auth_tokens(user_id, purpose)`,
    `CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      full_name TEXT,
      email TEXT,
      whatsapp TEXT,
      service TEXT,
      package_type TEXT,
      word_count INTEGER,
      deadline TEXT,
      budget REAL,
      academic_level TEXT,
      language TEXT,
      subject TEXT,
      paper_type TEXT,
      references_count INTEGER,
      citation_style TEXT,
      writer_tier TEXT,
      assigned_writer TEXT,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS orders_user ON orders(user_id, created_at)`,
    `CREATE INDEX IF NOT EXISTS orders_created ON orders(created_at)`,
    `CREATE TABLE IF NOT EXISTS order_files (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      r2_key TEXT NOT NULL,
      filename TEXT NOT NULL,
      size INTEGER,
      content_type TEXT,
      uploaded_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS order_files_order ON order_files(order_id)`,
    `CREATE TABLE IF NOT EXISTS writers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      degree TEXT NOT NULL DEFAULT '',
      subjects TEXT NOT NULL DEFAULT '[]',
      email TEXT NOT NULL DEFAULT '',
      whatsapp TEXT NOT NULL DEFAULT '',
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_by TEXT,
      updated_at TEXT NOT NULL
    )`,
  ],
  // 2 — deleted orders wait 3 days in "Deleted orders" before removal
  [
    `ALTER TABLE orders ADD COLUMN deleted_at TEXT`,
    `ALTER TABLE orders ADD COLUMN deleted_by TEXT`,
    `CREATE INDEX IF NOT EXISTS orders_deleted ON orders(deleted_at)`,
  ],
  // 3 — one order per checkout attempt, even if the browser retries
  [
    `ALTER TABLE orders ADD COLUMN client_ref TEXT`,
    `CREATE UNIQUE INDEX IF NOT EXISTS orders_client_ref ON orders(user_id, client_ref) WHERE client_ref IS NOT NULL`,
  ],
  // 4 — Writing vs Editing & Proofreading, as its own field
  [`ALTER TABLE orders ADD COLUMN order_type TEXT NOT NULL DEFAULT 'writing'`],
  // 5 — the currency the student saw (same amount; € in Europe, $ elsewhere)
  [`ALTER TABLE orders ADD COLUMN currency TEXT NOT NULL DEFAULT 'USD'`],
  // 6 — each student's website language, for their emails
  [
    `ALTER TABLE users ADD COLUMN locale TEXT NOT NULL DEFAULT 'en'`,
    `ALTER TABLE orders ADD COLUMN locale TEXT NOT NULL DEFAULT 'en'`,
  ],
  // 7 — notifications for students (order completed / cancelled)
  [
    `CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      order_id TEXT NOT NULL,
      type TEXT NOT NULL,
      created_at TEXT NOT NULL,
      read_at TEXT
    )`,
    `CREATE INDEX IF NOT EXISTS notifications_user ON notifications(user_id, created_at)`,
  ],
  // 8 — revision requests from students (their files are order_files of kind
  // "revision", linked by revision_id); new statuses "delivered" and "revision"
  [
    `CREATE TABLE IF NOT EXISTS revisions (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS revisions_order ON revisions(order_id, created_at)`,
    `ALTER TABLE order_files ADD COLUMN revision_id TEXT`,
  ],
  // 9 — deliveries from the team: a message plus files (order_files of kind
  // "deliverable", linked by delivery_id), sent together with one click
  [
    `CREATE TABLE IF NOT EXISTS deliveries (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS deliveries_order ON deliveries(order_id, created_at)`,
    `ALTER TABLE order_files ADD COLUMN delivery_id TEXT`,
  ],
  // 10 — Stripe payments: new orders start as "unpaid" until Stripe confirms
  // the payment; the payment's details are kept on the order
  [
    `ALTER TABLE orders ADD COLUMN paid_at TEXT`,
    `ALTER TABLE orders ADD COLUMN amount_paid REAL`,
    `ALTER TABLE orders ADD COLUMN paid_currency TEXT`,
    `ALTER TABLE orders ADD COLUMN payment_method TEXT`,
    `ALTER TABLE orders ADD COLUMN stripe_session_id TEXT`,
    `ALTER TABLE orders ADD COLUMN stripe_payment_intent TEXT`,
    `ALTER TABLE orders ADD COLUMN checkout_attempt INTEGER NOT NULL DEFAULT 0`,
    `CREATE INDEX IF NOT EXISTS orders_stripe_session ON orders(stripe_session_id)`,
  ],
  // 11 — bank transfers: the student's chosen way to pay, and when they sent
  // the transfer receipt (receipts are order_files of kind "receipt")
  [`ALTER TABLE orders ADD COLUMN payment_choice TEXT`, `ALTER TABLE orders ADD COLUMN receipt_at TEXT`],
  // 12 — the student's specific field or research area within the subject
  [`ALTER TABLE orders ADD COLUMN subject_detail TEXT`],
  // 13 — CRM: leads (from uploaded Meta lead files, or added by hand) and
  // their timeline (notes, status changes, emails, WhatsApp, linked orders)
  [
    `CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      name TEXT,
      email TEXT,
      phone TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      source TEXT NOT NULL DEFAULT 'manual',
      campaign TEXT,
      ad_name TEXT,
      form_name TEXT,
      platform TEXT,
      external_id TEXT,
      answers TEXT,
      follow_up_at TEXT,
      order_id TEXT,
      lead_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      last_contact_at TEXT
    )`,
    `CREATE INDEX IF NOT EXISTS leads_status ON leads(status, lead_at)`,
    `CREATE INDEX IF NOT EXISTS leads_email ON leads(email)`,
    `CREATE INDEX IF NOT EXISTS leads_phone ON leads(phone)`,
    `CREATE INDEX IF NOT EXISTS leads_external ON leads(external_id)`,
    `CREATE TABLE IF NOT EXISTS lead_activities (
      id TEXT PRIMARY KEY,
      lead_id TEXT NOT NULL,
      type TEXT NOT NULL,
      text TEXT,
      by_email TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS lead_activities_lead ON lead_activities(lead_id, created_at)`,
  ],
  // 14: admin email: the inbox (emails received at info@ and sent from the
  // admin panel), email campaigns and unsubscribes.
  [
    `CREATE TABLE IF NOT EXISTS mail_messages (
      id TEXT PRIMARY KEY,
      direction TEXT NOT NULL,
      contact_email TEXT NOT NULL,
      contact_name TEXT,
      from_email TEXT NOT NULL,
      to_email TEXT NOT NULL,
      subject TEXT,
      text TEXT,
      html TEXT,
      message_id TEXT,
      in_reply_to TEXT,
      provider_id TEXT,
      attachments TEXT,
      read_at TEXT,
      by_email TEXT,
      campaign_id TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS mail_contact ON mail_messages(contact_email, created_at)`,
    `CREATE INDEX IF NOT EXISTS mail_created ON mail_messages(created_at)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS mail_provider ON mail_messages(provider_id)`,
    `CREATE TABLE IF NOT EXISTS mail_campaigns (
      id TEXT PRIMARY KEY,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      language TEXT NOT NULL DEFAULT 'en',
      audience TEXT NOT NULL,
      total INTEGER NOT NULL DEFAULT 0,
      sent INTEGER NOT NULL DEFAULT 0,
      failed INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'sending',
      created_by TEXT,
      created_at TEXT NOT NULL,
      finished_at TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS mail_campaign_recipients (
      campaign_id TEXT NOT NULL,
      email TEXT NOT NULL,
      name TEXT,
      locale TEXT,
      lead_id TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      error TEXT,
      sent_at TEXT,
      PRIMARY KEY (campaign_id, email)
    )`,
    `CREATE INDEX IF NOT EXISTS mail_recipients_status ON mail_campaign_recipients(campaign_id, status)`,
    `CREATE TABLE IF NOT EXISTS mail_unsubscribes (
      email TEXT PRIMARY KEY,
      created_at TEXT NOT NULL
    )`,
  ],
  // 15: Meta ad measurement for an order (browser cookies, only with consent).
  [`ALTER TABLE orders ADD COLUMN ad_tracking TEXT`],
  // 16: CRM project details and quote for a lead (JSON, see lib/deal.ts).
  [`ALTER TABLE leads ADD COLUMN deal TEXT`],
  // 17: inbox drafts (unsent emails) and junk senders (their emails go to Junk).
  [
    `CREATE TABLE IF NOT EXISTS mail_drafts (
      id TEXT PRIMARY KEY,
      to_email TEXT,
      to_name TEXT,
      subject TEXT,
      body TEXT,
      in_reply_to TEXT,
      by_email TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS mail_drafts_updated ON mail_drafts(updated_at)`,
    `CREATE TABLE IF NOT EXISTS mail_junk (
      email TEXT PRIMARY KEY,
      by_email TEXT,
      created_at TEXT NOT NULL
    )`,
  ],
  // 18: student reviews of completed orders (one per order); shown on the
  // website once the team publishes them (lib/reviews.ts).
  [
    `CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL UNIQUE,
      user_id TEXT,
      name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      content TEXT NOT NULL,
      paper TEXT,
      level TEXT,
      published INTEGER NOT NULL DEFAULT 0,
      published_at TEXT,
      seen_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS reviews_published ON reviews(published, published_at)`,
  ],
];

let ready: Promise<void> | null = null;

async function migrate(db: D1Database) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)`).run();
  const row = await db.prepare(`SELECT value FROM meta WHERE key = 'schema_version'`).first<{ value: string }>();
  const current = Number(row?.value ?? 0);
  for (let v = current; v < MIGRATIONS.length; v++) {
    await db.batch([
      ...MIGRATIONS[v].map((sql) => db.prepare(sql)),
      db
        .prepare(
          `INSERT INTO meta (key, value) VALUES ('schema_version', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
        )
        .bind(String(v + 1)),
    ]);
  }
}

/** The D1 database, with the schema up to date. Throws NoDatabaseError if there isn't one. */
export async function getDB(): Promise<D1Database> {
  const db = (await env())?.DB;
  if (!db) throw new NoDatabaseError();
  if (!ready) {
    ready = migrate(db).catch((err) => {
      ready = null; // retry on the next request
      throw err;
    });
  }
  await ready;
  return db;
}

/** The R2 bucket for order files. Throws NoDatabaseError if there isn't one. */
export async function getFiles(): Promise<R2Bucket> {
  const files = (await env())?.FILES;
  if (!files) throw new NoDatabaseError();
  return files;
}

/**
 * Run work after the response is sent (e.g. emails), so the visitor doesn't
 * wait for it. Falls back to waiting where that isn't available.
 */
export async function afterResponse(work: Promise<unknown>) {
  const live = (globalThis as Record<symbol, { ctx?: { waitUntil?: (p: Promise<unknown>) => void } } | undefined>)[
    Symbol.for("__cloudflare-context__")
  ];
  if (live?.ctx?.waitUntil) {
    live.ctx.waitUntil(work.catch((err) => console.error("Background task failed:", err)));
    return;
  }
  await work.catch((err) => console.error("Background task failed:", err));
}

/** A new random id (32 hex characters). */
export const newId = () => crypto.randomUUID().replace(/-/g, "");

export const nowIso = () => new Date().toISOString();
