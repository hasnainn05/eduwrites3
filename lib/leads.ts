// CRM: leads from Meta lead files (uploaded in the admin panel) or added by
// hand, with a timeline of everything done with each lead. Admin only.
import { getDB, newId, nowIso } from "@/lib/db";

export const LEAD_STATUSES = ["new", "contacted", "interested", "follow_up", "ordered", "not_interested"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const ACTIVITY_TYPES = ["created", "note", "status", "email", "whatsapp", "follow_up", "order", "edit"] as const;
export type ActivityType = (typeof ACTIVITY_TYPES)[number];

import type { Deal } from "./deal";

type LeadRow = {
  deal?: string;
  received?: number;
  unit?: string;
  replied?: string;
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  status: LeadStatus;
  source: string;
  campaign: string | null;
  ad_name: string | null;
  form_name: string | null;
  platform: string | null;
  external_id: string | null;
  answers: string | null;
  follow_up_at: string | null;
  order_id: string | null;
  lead_at: string;
  created_at: string;
  updated_at: string;
  last_contact_at: string | null;
};

type ActivityRow = { id: string; lead_id: string; type: ActivityType; text: string | null; by_email: string | null; created_at: string };

const leadOut = (l: LeadRow) => ({
  _id: l.id,
  deal: l.deal ? JSON.parse(l.deal) as Deal : undefined,
  paid: l.received ?? undefined,
  paidCurrency: l.unit ?? undefined,
  repliedAt: l.replied ?? undefined,
  name: l.name ?? "",
  email: l.email ?? "",
  phone: l.phone ?? "",
  status: l.status,
  source: l.source,
  campaign: l.campaign ?? "",
  adName: l.ad_name ?? "",
  formName: l.form_name ?? "",
  platform: l.platform ?? "",
  externalId: l.external_id ?? "",
  /** The form's other questions and answers, in order. */
  answers: (() => {
    try {
      return l.answers ? (JSON.parse(l.answers) as { q: string; a: string }[]) : [];
    } catch {
      return [];
    }
  })(),
  followUpAt: l.follow_up_at ?? undefined,
  orderId: l.order_id ?? undefined,
  leadAt: l.lead_at,
  createdAt: l.created_at,
  updatedAt: l.updated_at,
  lastContactAt: l.last_contact_at ?? undefined,
});
export type LeadOut = ReturnType<typeof leadOut>;

const activityOut = (a: ActivityRow) => ({
  _id: a.id,
  type: a.type,
  text: a.text ?? "",
  by: a.by_email ?? undefined,
  createdAt: a.created_at,
});

/** Lowercased email, or "" if it doesn't look like one. */
export const normEmail = (v: unknown) => {
  const s = String(v ?? "").trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : "";
};
/** Phone as "+" and digits (Meta exports "p:+44…"); "" if too short to be a number. */
export const normPhone = (v: unknown) => {
  let s = String(v ?? "").replace(/^p:/i, "").trim();
  const plus = s.startsWith("+") || s.startsWith("00");
  s = s.replace(/^00/, "").replace(/\D/g, "");
  if (s.length < 7) return "";
  // "+33 0612…" → "+33612…": the leading 0 of a national number isn't dialled
  // after these country codes (WhatsApp links fail with it).
  if (plus) s = s.replace(/^(33|44|32|31|41|43|49|353)0(?=\d{8})/, "$1");
  return (plus ? "+" : "") + s;
};
const clip = (v: unknown, max = 200) => String(v ?? "").trim().slice(0, max);

export type LeadInput = {
  name?: string;
  email?: string;
  phone?: string;
  campaign?: string;
  adName?: string;
  formName?: string;
  platform?: string;
  externalId?: string;
  answers?: { q: string; a: string }[];
  leadAt?: string;
  source?: "import" | "manual";
};

async function logActivity(leadId: string, type: ActivityType, text: string, by?: string) {
  const db = await getDB();
  await db
    .prepare(`INSERT INTO lead_activities (id, lead_id, type, text, by_email, created_at) VALUES (?, ?, ?, ?, ?, ?)`)
    .bind(newId(), leadId, type, text.slice(0, 5000), by ?? null, nowIso())
    .run();
}

/** Find a lead that is the same person: same Meta lead id, email or phone. */
async function findDuplicate(i: { externalId?: string; email?: string; phone?: string }) {
  const db = await getDB();
  const conds: string[] = [];
  const vals: string[] = [];
  if (i.externalId) (conds.push("external_id = ?"), vals.push(i.externalId));
  if (i.email) (conds.push("email = ?"), vals.push(i.email));
  if (i.phone) (conds.push("phone = ?"), vals.push(i.phone));
  if (!conds.length) return null;
  return db.prepare(`SELECT id FROM leads WHERE ${conds.join(" OR ")} LIMIT 1`).bind(...vals).first<{ id: string }>();
}

function cleanInput(i: LeadInput) {
  const leadAt = i.leadAt && !Number.isNaN(Date.parse(i.leadAt)) ? new Date(i.leadAt).toISOString() : nowIso();
  return {
    name: clip(i.name, 120),
    email: normEmail(i.email),
    phone: normPhone(i.phone),
    campaign: clip(i.campaign),
    adName: clip(i.adName),
    formName: clip(i.formName),
    platform: clip(i.platform, 40),
    externalId: clip(i.externalId, 100),
    answers: (i.answers ?? [])
      .map((x) => ({ q: clip(x.q, 200), a: clip(x.a, 2000) }))
      .filter((x) => x.q && x.a)
      .slice(0, 40),
    leadAt,
  };
}

/** Add one lead. Returns { id, duplicate } — a duplicate isn't added again. */
export async function createLead(input: LeadInput, by?: string) {
  const c = cleanInput(input);
  if (!c.name && !c.email && !c.phone) throw new Error("A lead needs at least a name, an email or a phone number.");
  const dup = await findDuplicate(c);
  if (dup) return { id: dup.id, duplicate: true };
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  await db
    .prepare(
      `INSERT INTO leads (id, name, email, phone, status, source, campaign, ad_name, form_name, platform, external_id, answers,
        lead_at, created_at, updated_at) VALUES (?, ?, ?, ?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      id,
      c.name || null,
      c.email || null,
      c.phone || null,
      input.source ?? "manual",
      c.campaign || null,
      c.adName || null,
      c.formName || null,
      c.platform || null,
      c.externalId || null,
      c.answers.length ? JSON.stringify(c.answers) : null,
      c.leadAt,
      now,
      now,
    )
    .run();
  await logActivity(
    id,
    "created",
    input.source === "import" ? `Imported from a lead file${c.campaign ? ` (${c.campaign})` : ""}` : "Added by hand",
    by,
  );
  return { id, duplicate: false };
}

/** Import many leads (from an uploaded file). Same person twice is skipped. */
export async function importLeads(rows: LeadInput[], by?: string) {
  let added = 0;
  let duplicates = 0;
  let invalid = 0;
  for (const row of rows) {
    try {
      const r = await createLead({ ...row, source: "import" }, by);
      if (r.duplicate) duplicates++;
      else added++;
    } catch {
      invalid++;
    }
  }
  if (added) await linkExistingOrders();
  return { added, duplicates, invalid };
}

const leadQuery = `SELECT l.*, o.amount_paid AS received, COALESCE(o.paid_currency,o.currency) AS unit,
  (SELECT MAX(created_at) FROM mail_messages m WHERE m.contact_email=l.email AND m.direction='in') AS replied
  FROM leads l LEFT JOIN orders o ON l.order_id=o.id AND o.deleted_at IS NULL AND o.paid_at IS NOT NULL`;

export async function listLeads() {
  const db = await getDB();
  const { results } = await db.prepare(`${leadQuery} ORDER BY l.lead_at DESC LIMIT 5000`).all<LeadRow>();
  return results.map(leadOut);
}

export async function getLead(id: string) {
  const db = await getDB();
  const [l, a] = await db.batch([
    db.prepare(`${leadQuery} WHERE l.id = ?`).bind(id),
    db.prepare(`SELECT * FROM lead_activities WHERE lead_id = ? ORDER BY created_at DESC`).bind(id),
  ]);
  const row = l.results[0] as LeadRow | undefined;
  if (!row) return null;
  return { ...leadOut(row), activities: (a.results as ActivityRow[]).map(activityOut) };
}

export const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  interested: "Interested",
  follow_up: "Follow-up",
  ordered: "Ordered",
  not_interested: "Not interested",
};

/** Change status, follow-up date or contact details; each change goes on the timeline. */
export async function updateLead(
  id: string,
  patch: { deal?: Deal; status?: LeadStatus; followUpAt?: string | null; name?: string; email?: string; phone?: string },
  by?: string,
) {
  const before = await getLead(id);
  if (!before) return null;
  const sets: string[] = [];
  const vals: unknown[] = [];
  const log: [ActivityType, string][] = [];
  if (patch.deal && JSON.stringify(before.deal) !== JSON.stringify(patch.deal)) {
    sets.push("deal = ?");
    vals.push(JSON.stringify(patch.deal));
    log.push(["edit", "Project details updated · " + patch.deal.currency + " " + patch.deal.quote.toFixed(2)]);
  }
  if (patch.status && patch.status !== before.status) {
    sets.push("status = ?");
    vals.push(patch.status);
    log.push(["status", `Status: ${STATUS_LABEL[before.status]} → ${STATUS_LABEL[patch.status]}`]);
  }
  if (patch.followUpAt !== undefined) {
    const v = patch.followUpAt && !Number.isNaN(Date.parse(patch.followUpAt)) ? new Date(patch.followUpAt).toISOString() : null;
    if (v !== (before.followUpAt ?? null)) {
      sets.push("follow_up_at = ?");
      vals.push(v);
      log.push(["follow_up", v ? `Follow-up set for ${v.slice(0, 10)}` : "Follow-up cleared"]);
    }
  }
  for (const [key, col, norm] of [
    ["name", "name", (x: unknown) => clip(x, 120)],
    ["email", "email", normEmail],
    ["phone", "phone", normPhone],
  ] as const) {
    const v = patch[key];
    if (v === undefined) continue;
    const n = norm(v);
    if (n !== before[key]) {
      sets.push(`${col} = ?`);
      vals.push(n || null);
      log.push(["edit", `${key[0].toUpperCase()}${key.slice(1)} changed to ${n || "(empty)"}`]);
    }
  }
  if (!sets.length) return before;
  sets.push("updated_at = ?");
  vals.push(nowIso());
  const db = await getDB();
  await db.prepare(`UPDATE leads SET ${sets.join(", ")} WHERE id = ?`).bind(...vals, id).run();
  for (const [t, text] of log) await logActivity(id, t, text, by);
  return getLead(id);
}

/** Record contact with the lead (a note, an email, a WhatsApp chat). */
export async function addActivity(id: string, type: "note" | "email" | "whatsapp", text: string, by?: string) {
  const db = await getDB();
  const now = nowIso();
  const lead = await getLead(id);
  if (!lead) return null;
  await logActivity(id, type, text, by);
  const contact = type !== "note";
  // Reaching out moves a new lead to Contacted.
  const toContacted = contact && lead.status === "new";
  await db
    .prepare(
      `UPDATE leads SET updated_at = ?${contact ? ", last_contact_at = ?" : ""}${toContacted ? ", status = 'contacted'" : ""} WHERE id = ?`,
    )
    .bind(...(contact ? [now, now] : [now]), id)
    .run();
  if (toContacted) await logActivity(id, "status", "Status: New → Contacted", by);
  return getLead(id);
}

export async function deleteLead(id: string) {
  const db = await getDB();
  const [, r] = await db.batch([
    db.prepare(`DELETE FROM lead_activities WHERE lead_id = ?`).bind(id),
    db.prepare(`DELETE FROM leads WHERE id = ?`).bind(id),
  ]);
  return (r?.meta?.changes ?? 0) > 0;
}

/**
 * When someone places an order, find their lead by email or phone and mark
 * it Ordered (with a link to the order). Never throws: a failure here must
 * not affect the order.
 */
export async function linkOrderToLead(order: { _id: string; email?: string; whatsapp?: string; user?: { email?: string } }) {
  try {
    const email = normEmail(order.user?.email || order.email);
    const phone = normPhone(order.whatsapp);
    if (!email && !phone) return;
    const db = await getDB();
    const conds = [email ? "email = ?" : "", phone ? "phone = ?" : ""].filter(Boolean).join(" OR ");
    const { results } = await db
      .prepare(`SELECT id, status FROM leads WHERE (${conds}) AND (order_id IS NULL OR order_id != ?)`)
      .bind(...[email, phone].filter(Boolean), order._id)
      .all<{ id: string; status: LeadStatus }>();
    const now = nowIso();
    for (const l of results) {
      await db
        .prepare(`UPDATE leads SET status = 'ordered', order_id = ?, follow_up_at = NULL, updated_at = ? WHERE id = ?`)
        .bind(order._id, now, l.id)
        .run();
      await logActivity(l.id, "order", `Placed order #${order._id.slice(-6).toUpperCase()}`);
    }
  } catch (err) {
    console.error("Linking order to lead failed:", err instanceof Error ? err.message : err);
  }
}

/** After an import: mark new leads who already have an order. */
async function linkExistingOrders() {
  const db = await getDB();
  const { results } = await db
    .prepare(
      `SELECT o.id, COALESCE(u.email, o.email) AS email, o.whatsapp FROM orders o LEFT JOIN users u ON u.id = o.user_id
       WHERE o.deleted_at IS NULL AND o.status != 'cancelled'
         AND (LOWER(COALESCE(u.email, o.email)) IN (SELECT email FROM leads WHERE order_id IS NULL AND email IS NOT NULL)
              OR o.whatsapp IS NOT NULL)
       ORDER BY o.created_at DESC LIMIT 2000`,
    )
    .all<{ id: string; email: string | null; whatsapp: string | null }>();
  for (const o of results) await linkOrderToLead({ _id: o.id, email: o.email ?? undefined, whatsapp: o.whatsapp ?? undefined });
}

// Message templates for emails and WhatsApp ({name} and {first_name} are filled in).
export type LeadTemplates = {
  whatsapp: string;
  email: { id: string; name: string; subject: string; body: string }[];
};

export const DEFAULT_TEMPLATES: LeadTemplates = {
  whatsapp: "Hi {first_name}, this is EduWrites. Thanks for your enquiry! How can we help with your assignment?",
  email: [
    {
      id: "welcome",
      name: "First contact",
      subject: "Your enquiry with EduWrites",
      body: "Hi {first_name},\n\nThank you for your interest in EduWrites. Tell us a little about your assignment (subject, length and deadline) and we'll get back to you with the best option and price.\n\nYou can also place your order directly at https://eduwrites.com/order.\n\nBest regards,\nThe EduWrites team",
    },
    {
      id: "follow-up",
      name: "Follow-up",
      subject: "Still need help with your assignment?",
      body: "Hi {first_name},\n\nJust following up on your enquiry. Do you still need help with your assignment? Reply to this email or message us on WhatsApp and we'll get started.\n\nBest regards,\nThe EduWrites team",
    },
  ],
};

export async function getTemplates(): Promise<LeadTemplates> {
  try {
    const db = await getDB();
    const row = await db.prepare(`SELECT value FROM settings WHERE key = 'crm_templates'`).first<{ value: string }>();
    if (!row) return DEFAULT_TEMPLATES;
    const v = JSON.parse(row.value) as Partial<LeadTemplates>;
    return {
      whatsapp: typeof v.whatsapp === "string" ? v.whatsapp : DEFAULT_TEMPLATES.whatsapp,
      email: Array.isArray(v.email) ? v.email : DEFAULT_TEMPLATES.email,
    };
  } catch {
    return DEFAULT_TEMPLATES;
  }
}

export async function saveTemplates(t: LeadTemplates, by?: string) {
  const db = await getDB();
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES ('crm_templates', ?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
    )
    .bind(JSON.stringify(t), by ?? null, nowIso())
    .run();
}

/** Fill {name} and {first_name} for a lead. */
export function fillTemplate(text: string, lead: { name?: string }) {
  const name = (lead.name || "").trim();
  const first = name.split(/\s+/)[0] || "there";
  return text.replace(/\{first_name\}/g, first).replace(/\{name\}/g, name || "there");
}
