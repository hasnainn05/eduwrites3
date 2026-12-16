// Admin email: one inbox for info@eduwrites.com inside the admin panel.
//
// - Sending: emails written in the admin panel go out through Resend from
//   info@eduwrites.com, so replies come back to the same address.
// - Receiving: the info@ mailbox (at Hostinger) forwards a copy of each email
//   to a Resend receiving address; Resend calls /api/mail/inbound, and the
//   email (with its attachments, copied to R2) appears in Admin → Inbox.
// - Campaigns: one email to many leads and/or students, sent in small batches,
//   each with an unsubscribe link. Unsubscribed addresses are never emailed
//   by a campaign again (one-to-one emails still work).
//
// Conversations are grouped by the other person's email address.
import { getDB, getFiles, newId, nowIso } from "@/lib/db";
import { escape, layout } from "@/lib/email";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

const API = () => (process.env.RESEND_API_BASE || "https://api.resend.com").replace(/\/$/, "");
export const INBOX_ADDRESS = () => (process.env.CRM_REPLY_TO || "info@eduwrites.com").toLowerCase();
const FROM = () => process.env.MAIL_FROM || `EduWrites <${INBOX_ADDRESS()}>`;
const SITE = () => (process.env.APP_URL || "https://eduwrites.com").replace(/\/$/, "");

export class MailError extends Error {
  constructor(
    message: string,
    public status = 502,
    public retryAfter?: number,
  ) {
    super(message);
  }
}

async function resend<T>(method: "GET" | "POST", path: string, body?: unknown, idempotencyKey?: string): Promise<T> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new MailError("Email isn't set up (RESEND_API_KEY is missing).", 503);
  const res = await fetch(API() + path, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("Resend error", method, path, res.status, text.slice(0, 500));
    let msg = "";
    try {
      msg = (JSON.parse(text) as { message?: string }).message ?? "";
    } catch {}
    if (res.status === 429) {
      const quota = /quota|daily|monthly/i.test(msg);
      throw new MailError(
        quota ? `Your Resend plan's sending limit is reached: ${msg}` : "Sending too fast; trying again shortly.",
        429,
        quota ? undefined : Number(res.headers.get("retry-after")) || 1,
      );
    }
    if (res.status === 401 || res.status === 403)
      throw new MailError(
        `Resend refused this (${res.status}). ${msg || "The API key may only have sending access."}`,
        502,
      );
    throw new MailError(msg ? `Email failed: ${msg}` : "We couldn't send the email. Please try again.", 502);
  }
  return (await res.json().catch(() => ({}))) as T;
}

// ---------- helpers ----------

export const normEmail = (v: unknown) => String(v ?? "").trim().toLowerCase();
const EMAIL_RE = /^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i;
export const isEmail = (v: string) => EMAIL_RE.test(v);

/** "Sara Khan <sara@x.com>" → { name: "Sara Khan", email: "sara@x.com" } */
export function parseAddress(v: string): { name: string; email: string } {
  const m = v.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
  if (m) return { name: m[1].trim(), email: normEmail(m[2]) };
  return { name: "", email: normEmail(v) };
}

/** {first_name} and {name}; with no name, the placeholder (and the space before it) goes. */
export function personalize(text: string, name?: string | null) {
  const full = (name || "").trim();
  const first = full.split(/\s+/)[0] || "";
  const put = (s: string, key: string, value: string) =>
    value ? s.split(`{${key}}`).join(value) : s.replace(new RegExp(`[ \\t]*\\{${key}\\}`, "g"), "");
  return put(put(text, "first_name", first), "name", full);
}

/** Plain text → email HTML: escaped, links clickable, line breaks kept. */
export function textToHtml(text: string) {
  const linked = escape(text).replace(
    /(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g,
    (u) => `<a href="${u}" style="color:#3d5afe">${u}</a>`,
  );
  return `<div style="font-size:15px;line-height:1.6">${linked.replace(/\r?\n/g, "<br>")}</div>`;
}

// ---------- unsubscribe ----------

async function hmac(text: string) {
  const secret = process.env.JWT_SECRET || "dev-secret";
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`unsubscribe:${text}`)));
  return btoa(String.fromCharCode(...mac.slice(0, 16)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

const b64url = (s: string) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(s)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const unb64url = (s: string) => {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
  } catch {
    return "";
  }
};

export async function unsubscribeParams(email: string) {
  const e = normEmail(email);
  return `e=${b64url(e)}&t=${await hmac(e)}`;
}

/** The email address in an unsubscribe link, if its signature is right. */
export async function checkUnsubscribe(e: string, t: string): Promise<string | null> {
  const email = normEmail(unb64url(e));
  if (!email || !isEmail(email) || !t) return null;
  return (await hmac(email)) === t ? email : null;
}

export async function unsubscribe(email: string) {
  const db = await getDB();
  await db
    .prepare(`INSERT INTO mail_unsubscribes (email, created_at) VALUES (?, ?) ON CONFLICT(email) DO NOTHING`)
    .bind(normEmail(email), nowIso())
    .run();
}

export async function isUnsubscribed(email: string) {
  const db = await getDB();
  return !!(await db.prepare(`SELECT 1 FROM mail_unsubscribes WHERE email = ?`).bind(normEmail(email)).first());
}

export async function resubscribe(email: string) {
  const db = await getDB();
  await db.prepare(`DELETE FROM mail_unsubscribes WHERE email = ?`).bind(normEmail(email)).run();
}

// ---------- messages ----------

export type MailAttachment = { name: string; key: string; size: number; type: string };

type MessageRow = {
  id: string;
  direction: "in" | "out";
  contact_email: string;
  contact_name: string | null;
  from_email: string;
  to_email: string;
  subject: string | null;
  text: string | null;
  html: string | null;
  message_id: string | null;
  in_reply_to: string | null;
  provider_id: string | null;
  attachments: string | null;
  read_at: string | null;
  by_email: string | null;
  campaign_id: string | null;
  created_at: string;
};

export type MailMessage = {
  id: string;
  direction: "in" | "out";
  contactEmail: string;
  contactName: string;
  from: string;
  to: string;
  subject: string;
  text: string;
  hasHtml: boolean;
  messageId: string;
  attachments: MailAttachment[];
  read: boolean;
  by: string;
  campaignId: string;
  createdAt: string;
};

const toMessage = (r: MessageRow): MailMessage => ({
  id: r.id,
  direction: r.direction,
  contactEmail: r.contact_email,
  contactName: r.contact_name ?? "",
  from: r.from_email,
  to: r.to_email,
  subject: r.subject ?? "",
  text: r.text ?? "",
  hasHtml: !!r.html,
  messageId: r.message_id ?? "",
  attachments: r.attachments ? (JSON.parse(r.attachments) as MailAttachment[]) : [],
  read: r.direction === "out" || !!r.read_at,
  by: r.by_email ?? "",
  campaignId: r.campaign_id ?? "",
  createdAt: r.created_at,
});

export type Conversation = {
  email: string;
  name: string;
  subject: string;
  snippet: string;
  lastAt: string;
  lastDirection: "in" | "out";
  unread: number;
  count: number;
  leadId: string;
  userId: string;
};

/**
 * Conversations, newest first. "inbox" = people who wrote to us; "sent" =
 * people we wrote to who haven't replied; campaign-only emails stay out of
 * both (they're under Campaigns).
 */
export async function listConversations(opts: { box?: "inbox" | "sent" | "unread" | "junk"; q?: string } = {}) {
  const db = await getDB();
  const q = (opts.q || "").trim().toLowerCase();
  const like = `%${q.replace(/[%_]/g, "")}%`;
  const rows = await db
    .prepare(
      `SELECT m.contact_email AS email,
              MAX(m.created_at) AS last_at,
              SUM(CASE WHEN m.direction = 'in' AND m.read_at IS NULL THEN 1 ELSE 0 END) AS unread,
              SUM(CASE WHEN m.direction = 'in' THEN 1 ELSE 0 END) AS incoming,
              COUNT(*) AS count
         FROM mail_messages m
        WHERE (m.campaign_id IS NULL OR m.direction = 'in')
          AND m.contact_email ${opts.box === "junk" ? "IN" : "NOT IN"} (SELECT email FROM mail_junk)
          ${q ? "AND (m.contact_email LIKE ? OR LOWER(COALESCE(m.contact_name,'')) LIKE ? OR LOWER(COALESCE(m.subject,'')) LIKE ?)" : ""}
        GROUP BY m.contact_email
        ${opts.box === "unread" ? "HAVING unread > 0" : opts.box === "sent" ? "HAVING incoming = 0" : opts.box === "inbox" ? "HAVING incoming > 0" : ""}
        ORDER BY last_at DESC
        LIMIT 300`,
    )
    .bind(...(q ? [like, like, like] : []))
    .all<{ email: string; last_at: string; unread: number; incoming: number; count: number }>();
  const list = rows.results ?? [];
  if (!list.length) return [];
  // The latest message of each conversation, and who the person is.
  const emails = list.map((r) => r.email);
  const marks = emails.map(() => "?").join(",");
  const [latest, leads, users] = await Promise.all([
    db
      .prepare(
        `SELECT m.* FROM mail_messages m
          JOIN (SELECT contact_email, MAX(created_at) AS at FROM mail_messages
                 WHERE (campaign_id IS NULL OR direction = 'in') AND contact_email IN (${marks}) GROUP BY contact_email) x
            ON x.contact_email = m.contact_email AND x.at = m.created_at
          WHERE m.campaign_id IS NULL OR m.direction = 'in'`,
      )
      .bind(...emails)
      .all<MessageRow>(),
    db.prepare(`SELECT id, email, name FROM leads WHERE email IN (${marks})`).bind(...emails).all<{ id: string; email: string; name: string | null }>(),
    db
      .prepare(`SELECT id, LOWER(email) AS email, name FROM users WHERE LOWER(email) IN (${marks})`)
      .bind(...emails)
      .all<{ id: string; email: string; name: string }>(),
  ]);
  const last = new Map((latest.results ?? []).map((m) => [m.contact_email, m]));
  const lead = new Map((leads.results ?? []).map((l) => [l.email, l]));
  const user = new Map((users.results ?? []).map((u) => [u.email, u]));
  return list.map((r): Conversation => {
    const m = last.get(r.email);
    const name = m?.contact_name || user.get(r.email)?.name || lead.get(r.email)?.name || "";
    return {
      email: r.email,
      name,
      subject: m?.subject ?? "",
      snippet: (m?.text ?? "").replace(/\s+/g, " ").slice(0, 140),
      lastAt: r.last_at,
      lastDirection: m?.direction ?? "in",
      unread: r.unread,
      count: r.count,
      leadId: lead.get(r.email)?.id ?? "",
      userId: user.get(r.email)?.id ?? "",
    };
  });
}

/** Everything exchanged with one person (oldest first), plus who they are. */
export async function getConversation(email: string) {
  const db = await getDB();
  const e = normEmail(email);
  const [msgs, lead, user, unsub, junk] = await Promise.all([
    db
      .prepare(`SELECT * FROM mail_messages WHERE contact_email = ? ORDER BY created_at ASC LIMIT 500`)
      .bind(e)
      .all<MessageRow>(),
    db.prepare(`SELECT id, name, status FROM leads WHERE email = ? LIMIT 1`).bind(e).first<{ id: string; name: string | null; status: string }>(),
    db.prepare(`SELECT id, name FROM users WHERE LOWER(email) = ? LIMIT 1`).bind(e).first<{ id: string; name: string }>(),
    isUnsubscribed(e),
    isJunk(e),
  ]);
  const messages = (msgs.results ?? []).map(toMessage);
  const name =
    [...messages].reverse().find((m) => m.direction === "in" && m.contactName)?.contactName ||
    user?.name ||
    lead?.name ||
    messages.find((m) => m.contactName)?.contactName ||
    "";
  return {
    email: e,
    name,
    messages,
    lead: lead ? { id: lead.id, status: lead.status } : null,
    user: user ? { id: user.id } : null,
    unsubscribed: unsub,
    junk,
  };
}

// ---------------------------------------------------------------------------
// Junk: a sender marked as junk has all their emails (now and later) in the
// Junk folder instead of the inbox, and out of the unread count.

export async function isJunk(email: string) {
  const db = await getDB();
  return Boolean(await db.prepare(`SELECT 1 AS x FROM mail_junk WHERE email = ?`).bind(normEmail(email)).first());
}

export async function setJunk(email: string, junk: boolean, by?: string) {
  const db = await getDB();
  const e = normEmail(email);
  if (junk) {
    await db.batch([
      db.prepare(`INSERT INTO mail_junk (email, by_email, created_at) VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING`).bind(e, by ?? null, nowIso()),
      db.prepare(`UPDATE mail_messages SET read_at = ? WHERE contact_email = ? AND direction = 'in' AND read_at IS NULL`).bind(nowIso(), e),
    ]);
  } else {
    await db.prepare(`DELETE FROM mail_junk WHERE email = ?`).bind(e).run();
  }
}

// ---------------------------------------------------------------------------
// Drafts: emails written in the admin panel and not sent yet (saved as you
// type). Attachments are not kept in drafts.

export type DraftRow = {
  id: string;
  to_email: string | null;
  to_name: string | null;
  subject: string | null;
  body: string | null;
  in_reply_to: string | null;
  by_email: string | null;
  created_at: string;
  updated_at: string;
};

const draftOut = (d: DraftRow) => ({
  id: d.id,
  to: d.to_email ?? "",
  name: d.to_name ?? "",
  subject: d.subject ?? "",
  body: d.body ?? "",
  inReplyTo: d.in_reply_to ?? "",
  by: d.by_email ?? "",
  createdAt: d.created_at,
  updatedAt: d.updated_at,
});
export type Draft = ReturnType<typeof draftOut>;

export async function listDrafts() {
  const db = await getDB();
  const r = await db.prepare(`SELECT * FROM mail_drafts ORDER BY updated_at DESC LIMIT 200`).all<DraftRow>();
  return (r.results ?? []).map(draftOut);
}

export async function draftCount() {
  const db = await getDB();
  return (await db.prepare(`SELECT COUNT(*) AS n FROM mail_drafts`).first<{ n: number }>())?.n ?? 0;
}

/** Create a draft (no id) or update one; returns it. */
export async function saveDraft(
  d: { id?: string; to?: string; name?: string; subject?: string; body?: string; inReplyTo?: string },
  by?: string,
) {
  const db = await getDB();
  const now = nowIso();
  const vals = [
    (d.to ?? "").trim().toLowerCase().slice(0, 320) || null,
    (d.name ?? "").trim().slice(0, 200) || null,
    (d.subject ?? "").slice(0, 300),
    (d.body ?? "").slice(0, 50_000),
    (d.inReplyTo ?? "").slice(0, 500) || null,
  ];
  if (d.id) {
    const r = await db
      .prepare(`UPDATE mail_drafts SET to_email = ?, to_name = ?, subject = ?, body = ?, in_reply_to = ?, updated_at = ? WHERE id = ?`)
      .bind(...vals, now, d.id)
      .run();
    if (r.meta.changes) return draftOut((await db.prepare(`SELECT * FROM mail_drafts WHERE id = ?`).bind(d.id).first<DraftRow>())!);
  }
  const id = newId();
  await db
    .prepare(
      `INSERT INTO mail_drafts (id, to_email, to_name, subject, body, in_reply_to, by_email, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, ...vals, by ?? null, now, now)
    .run();
  return draftOut((await db.prepare(`SELECT * FROM mail_drafts WHERE id = ?`).bind(id).first<DraftRow>())!);
}

export async function deleteDraft(id: string) {
  const db = await getDB();
  await db.prepare(`DELETE FROM mail_drafts WHERE id = ?`).bind(id).run();
}

export async function markRead(email: string, read = true) {
  const db = await getDB();
  await db
    .prepare(
      read
        ? `UPDATE mail_messages SET read_at = ? WHERE contact_email = ? AND direction = 'in' AND read_at IS NULL`
        : `UPDATE mail_messages SET read_at = NULL WHERE id = (SELECT id FROM mail_messages WHERE contact_email = ? AND direction = 'in' ORDER BY created_at DESC LIMIT 1)`,
    )
    .bind(...(read ? [nowIso(), normEmail(email)] : [normEmail(email)]))
    .run();
}

export async function unreadCount() {
  const db = await getDB();
  const r = await db
    .prepare(
      `SELECT COUNT(DISTINCT contact_email) AS n FROM mail_messages
        WHERE direction = 'in' AND read_at IS NULL AND contact_email NOT IN (SELECT email FROM mail_junk)`,
    )
    .first<{ n: number }>();
  return r?.n ?? 0;
}

/** A received email's HTML (shown in a sandboxed frame in the admin panel). */
export async function getMessageHtml(id: string) {
  const db = await getDB();
  const r = await db.prepare(`SELECT html FROM mail_messages WHERE id = ?`).bind(id).first<{ html: string | null }>();
  if (!r?.html) return null;
  if (r.html.startsWith("r2:")) {
    const obj = await (await getFiles()).get(r.html.slice(3));
    return obj ? await new Response(obj.body).text() : null;
  }
  return r.html;
}

/** An attachment's file, if it belongs to a stored message. */
export async function getAttachment(messageId: string, key: string) {
  const db = await getDB();
  const r = await db.prepare(`SELECT attachments FROM mail_messages WHERE id = ?`).bind(messageId).first<{ attachments: string | null }>();
  const att = (r?.attachments ? (JSON.parse(r.attachments) as MailAttachment[]) : []).find((a) => a.key === key);
  if (!att) return null;
  const obj = await (await getFiles()).get(att.key);
  return obj ? { att, obj } : null;
}

export async function deleteConversation(email: string) {
  const db = await getDB();
  const e = normEmail(email);
  const rows = await db.prepare(`SELECT attachments, html FROM mail_messages WHERE contact_email = ?`).bind(e).all<{ attachments: string | null; html: string | null }>();
  const keys: string[] = [];
  for (const r of rows.results ?? []) {
    for (const a of r.attachments ? (JSON.parse(r.attachments) as MailAttachment[]) : []) keys.push(a.key);
    if (r.html?.startsWith("r2:")) keys.push(r.html.slice(3));
  }
  if (keys.length) await (await getFiles()).delete(keys).catch(() => {});
  const res = await db.prepare(`DELETE FROM mail_messages WHERE contact_email = ?`).bind(e).run();
  return res.meta?.changes ?? 0;
}

// ---------- leads ----------

async function logOnLead(email: string, text: string, by: string | null, contacted: boolean) {
  const db = await getDB();
  const lead = await db.prepare(`SELECT id, status FROM leads WHERE email = ? LIMIT 1`).bind(normEmail(email)).first<{ id: string; status: string }>();
  if (!lead) return;
  const now = nowIso();
  const stmts = [
    db
      .prepare(`INSERT INTO lead_activities (id, lead_id, type, text, by_email, created_at) VALUES (?, ?, 'email', ?, ?, ?)`)
      .bind(newId(), lead.id, text.slice(0, 5000), by, now),
    db.prepare(`UPDATE leads SET updated_at = ?${contacted ? ", last_contact_at = ?" : ""} WHERE id = ?`).bind(...(contacted ? [now, now] : [now]), lead.id),
  ];
  if (contacted && lead.status === "new")
    stmts.push(
      db.prepare(`UPDATE leads SET status = 'contacted' WHERE id = ?`).bind(lead.id),
      db
        .prepare(`INSERT INTO lead_activities (id, lead_id, type, text, by_email, created_at) VALUES (?, ?, 'status', 'Status: New → Contacted', ?, ?)`)
        .bind(newId(), lead.id, by, now),
    );
  await db.batch(stmts);
}

// ---------- sending one email ----------

export type UploadedFile = { name: string; type: string; content: string /* base64 */ };

const MAX_ATTACH = 15 * 1024 * 1024;

/**
 * Send one email from info@ (a new email or a reply) and keep it in the inbox.
 * Not affected by unsubscribes: those only stop campaigns.
 */
export async function sendMail(input: {
  to: string;
  name?: string;
  subject: string;
  body: string;
  by: string;
  inReplyTo?: string;
  files?: UploadedFile[];
}) {
  const to = normEmail(input.to);
  if (!isEmail(to)) throw new MailError("Enter a valid email address.", 400);
  const subject = input.subject.trim().slice(0, 250);
  const body = input.body.trim().slice(0, 20000);
  if (!subject || !body) throw new MailError("Write a subject and a message.", 400);
  const files = (input.files ?? []).slice(0, 10);
  const size = files.reduce((n, f) => n + Math.floor((f.content.length * 3) / 4), 0);
  if (size > MAX_ATTACH) throw new MailError("Attachments can be 15 MB in total.", 400);

  const id = newId();
  const html = layout(textToHtml(body), "EduWrites · info@eduwrites.com");
  const sent = await resend<{ id?: string }>("POST", "/emails", {
    from: FROM(),
    to: [to],
    subject,
    html,
    text: body,
    reply_to: INBOX_ADDRESS(),
    headers: input.inReplyTo ? { "In-Reply-To": input.inReplyTo, References: input.inReplyTo } : undefined,
    attachments: files.length
      ? files.map((f) => ({ filename: f.name.slice(0, 150), content: f.content, content_type: f.type || undefined }))
      : undefined,
  }, `mail-${id}`);

  // Keep copies of the attachments, so the conversation shows them.
  const stored: MailAttachment[] = [];
  if (files.length) {
    const bucket = await getFiles();
    for (const [i, f] of files.entries()) {
      const key = `mail/${id}/${i}-${f.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120)}`;
      const bytes = Uint8Array.from(atob(f.content), (c) => c.charCodeAt(0));
      await bucket.put(key, bytes.buffer as ArrayBuffer, { httpMetadata: { contentType: f.type || "application/octet-stream" } });
      stored.push({ name: f.name, key, size: bytes.length, type: f.type || "application/octet-stream" });
    }
  }

  const db = await getDB();
  await db
    .prepare(
      `INSERT INTO mail_messages (id, direction, contact_email, contact_name, from_email, to_email, subject, text, in_reply_to, provider_id, attachments, by_email, created_at)
       VALUES (?, 'out', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      id,
      to,
      input.name?.trim() || null,
      INBOX_ADDRESS(),
      to,
      subject,
      body,
      input.inReplyTo ?? null,
      sent.id ?? null,
      stored.length ? JSON.stringify(stored) : null,
      input.by,
      nowIso(),
    )
    .run();
  await logOnLead(to, `Email: ${subject}\n\n${body}`, input.by, true);
  return id;
}

// ---------- receiving ----------

type ReceivedEmail = {
  id: string;
  from: string;
  to: string[];
  subject: string;
  reply_to?: string[] | null;
  html: string | null;
  text: string | null;
  message_id: string;
  headers?: Record<string, string> | null;
  created_at: string;
  attachments?: { id: string; filename: string | null; size: number; content_type: string; content_disposition: string | null }[];
};

/** Resend's webhook said an email arrived: fetch it and keep it. */
export async function receiveEmail(emailId: string) {
  const db = await getDB();
  if (await db.prepare(`SELECT 1 FROM mail_messages WHERE provider_id = ?`).bind(emailId).first()) return "duplicate";
  const e = await resend<ReceivedEmail>("GET", `/emails/receiving/${encodeURIComponent(emailId)}`);

  let sender = parseAddress(e.from || "");
  // If the forwarder rewrote From to our own address, the person is in Reply-To.
  const own = INBOX_ADDRESS().split("@")[1];
  if (sender.email.endsWith(`@${own}`) && e.reply_to?.[0]) sender = parseAddress(e.reply_to[0]);
  if (!sender.email) return "no-sender";

  const id = newId();
  const header = (k: string) =>
    Object.entries(e.headers ?? {}).find(([h]) => h.toLowerCase() === k)?.[1] as string | undefined;

  // Attachments: copy to R2 (Resend only keeps them for a while).
  const stored: MailAttachment[] = [];
  const atts = (e.attachments ?? []).filter((a) => a.content_disposition !== "inline");
  if (atts.length) {
    const list = await resend<{ data?: { id: string; filename?: string; size: number; content_type: string; download_url: string }[] }>(
      "GET",
      `/emails/receiving/${encodeURIComponent(emailId)}/attachments`,
    ).catch(() => ({ data: [] }));
    const bucket = await getFiles();
    for (const a of (list.data ?? []).filter((x) => atts.some((y) => y.id === x.id)).slice(0, 20)) {
      if (a.size > 25 * 1024 * 1024) continue;
      const res = await fetch(a.download_url).catch(() => null);
      if (!res?.ok) continue;
      const name = a.filename || "attachment";
      const key = `mail/${id}/${stored.length}-${name.replace(/[^\w.\- ]+/g, "_").slice(0, 120)}`;
      await bucket.put(key, await res.arrayBuffer(), { httpMetadata: { contentType: a.content_type || "application/octet-stream" } });
      stored.push({ name, key, size: a.size, type: a.content_type || "application/octet-stream" });
    }
  }

  return storeInbound({
    id,
    sender,
    to: (e.to ?? []).join(", "),
    subject: e.subject || "",
    text: e.text || "",
    html: e.html || null,
    messageId: e.message_id || header("message-id") || null,
    inReplyTo: header("in-reply-to") || null,
    providerId: emailId,
    attachments: stored,
    date: e.created_at,
  });
}

/** Save a received email (from any source) in the inbox and on the matching lead. */
async function storeInbound(m: {
  id: string;
  sender: { name: string; email: string };
  to: string;
  subject: string;
  text: string;
  html: string | null;
  messageId: string | null;
  inReplyTo: string | null;
  providerId: string;
  attachments: MailAttachment[];
  date?: string | null;
}) {
  const db = await getDB();
  let html = m.html;
  if (html && html.length > 200_000) {
    const key = `mail/${m.id}/body.html`;
    await (await getFiles()).put(key, html, { httpMetadata: { contentType: "text/html; charset=utf-8" } });
    html = `r2:${key}`;
  }
  const text = (m.text || (m.html ? htmlToText(m.html) : "")).slice(0, 100_000);
  const when = m.date && !Number.isNaN(Date.parse(m.date)) ? new Date(m.date).toISOString() : nowIso();

  await db
    .prepare(
      `INSERT INTO mail_messages (id, direction, contact_email, contact_name, from_email, to_email, subject, text, html, message_id, in_reply_to, provider_id, attachments, created_at)
       VALUES (?, 'in', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(provider_id) DO NOTHING`,
    )
    .bind(
      m.id,
      m.sender.email,
      m.sender.name || null,
      m.sender.email,
      m.to.slice(0, 500),
      m.subject.slice(0, 500),
      text,
      html,
      m.messageId,
      m.inReplyTo,
      m.providerId,
      m.attachments.length ? JSON.stringify(m.attachments) : null,
      when,
    )
    .run();
  await logOnLead(m.sender.email, `Email received: ${m.subject || "(no subject)"}\n\n${text.slice(0, 2000)}`, null, false);
  return "saved";
}

/**
 * An email received by Cloudflare Email Routing (cf-worker.js passes the raw
 * message here): info@eduwrites.com (Hostinger) forwards a copy to an address
 * on the receiving subdomain. Parsed with postal-mime; attachments go to R2.
 */
export async function receiveRawEmail(raw: ArrayBuffer, envelope: { from?: string; to?: string }) {
  const { default: PostalMime } = await import("postal-mime");
  const e = await PostalMime.parse(raw);
  const db = await getDB();
  // The same email twice (a retry): keep one. Its Message-ID identifies it.
  const providerId = `cf:${(e.messageId || "").trim() || crypto.randomUUID()}`.slice(0, 500);
  if (await db.prepare(`SELECT 1 FROM mail_messages WHERE provider_id = ?`).bind(providerId).first()) return "duplicate";

  const addr = (a?: { name?: string; address?: string } | null) => ({
    name: (a?.name || "").trim(),
    email: (a?.address || "").trim().toLowerCase(),
  });
  let sender = addr(e.from);
  // If the forwarder rewrote From to our own address, the person is in Reply-To.
  const own = INBOX_ADDRESS().split("@")[1];
  if ((!sender.email || sender.email.endsWith(`@${own}`)) && e.replyTo?.[0]) sender = addr(e.replyTo[0]);
  if (!sender.email && envelope.from) sender = { name: "", email: envelope.from.toLowerCase() };
  if (!sender.email) return "no-sender";

  const id = newId();
  const stored: MailAttachment[] = [];
  const bucket = await getFiles();
  for (const a of (e.attachments ?? []).filter((x) => x.disposition !== "inline").slice(0, 20)) {
    const content = typeof a.content === "string" ? new TextEncoder().encode(a.content) : new Uint8Array(a.content);
    if (content.byteLength > 25 * 1024 * 1024) continue;
    const name = a.filename || "attachment";
    const key = `mail/${id}/${stored.length}-${name.replace(/[^\w.\- ]+/g, "_").slice(0, 120)}`;
    await bucket.put(key, content.buffer.slice(content.byteOffset, content.byteOffset + content.byteLength) as ArrayBuffer, {
      httpMetadata: { contentType: a.mimeType || "application/octet-stream" },
    });
    stored.push({ name, key, size: content.byteLength, type: a.mimeType || "application/octet-stream" });
  }
  const header = (k: string) => e.headers?.find((h) => h.key.toLowerCase() === k)?.value;
  return storeInbound({
    id,
    sender,
    to: (e.to ?? []).map((t) => t.address).filter(Boolean).join(", ") || envelope.to || "",
    subject: e.subject || "",
    text: e.text || "",
    html: e.html || null,
    messageId: e.messageId || null,
    inReplyTo: e.inReplyTo || header("in-reply-to") || null,
    providerId,
    attachments: stored,
    date: e.date || null,
  });
}

function htmlToText(html: string) {
  return html
    .replace(/<(style|script|head)[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|tr|h\d|li)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Check a Resend (Svix / Standard Webhooks) signature. */
export async function verifyWebhook(body: string, headers: Headers, secret: string) {
  const id = headers.get("svix-id") || headers.get("webhook-id");
  const ts = headers.get("svix-timestamp") || headers.get("webhook-timestamp");
  const sigs = headers.get("svix-signature") || headers.get("webhook-signature");
  if (!id || !ts || !sigs) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  let raw: Uint8Array<ArrayBuffer>;
  try {
    raw = Uint8Array.from(atob(secret.replace(/^whsec_/, "")), (c) => c.charCodeAt(0));
  } catch {
    return false;
  }
  const key = await crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${id}.${ts}.${body}`)));
  const expected = btoa(String.fromCharCode(...mac));
  return sigs.split(" ").some((s) => s.split(",")[1] === expected);
}

// ---------- campaigns ----------

export type Audience = {
  /** leads, students (registered accounts), both, or a pasted list. */
  kind: "leads" | "students" | "both" | "list";
  statuses?: string[];
  campaign?: string;
  emails?: string;
};

type Recipient = { email: string; name: string | null; locale: string | null; lead_id: string | null };

async function audienceRecipients(a: Audience): Promise<Recipient[]> {
  const db = await getDB();
  const out = new Map<string, Recipient>();
  const add = (r: Recipient) => {
    const e = normEmail(r.email);
    if (e && isEmail(e) && !out.has(e)) out.set(e, { ...r, email: e });
  };
  if (a.kind === "leads" || a.kind === "both") {
    const conds = ["email IS NOT NULL", "email != ''"];
    const vals: string[] = [];
    const statuses = (a.statuses ?? []).filter(Boolean);
    if (statuses.length) (conds.push(`status IN (${statuses.map(() => "?").join(",")})`), vals.push(...statuses));
    if (a.campaign) (conds.push("campaign = ?"), vals.push(a.campaign));
    const r = await db
      .prepare(`SELECT email, name, NULL AS locale, id AS lead_id FROM leads WHERE ${conds.join(" AND ")} ORDER BY lead_at DESC`)
      .bind(...vals)
      .all<Recipient>();
    (r.results ?? []).forEach(add);
  }
  if (a.kind === "students" || a.kind === "both") {
    const r = await db
      .prepare(`SELECT email, name, locale, NULL AS lead_id FROM users WHERE role = 'user' ORDER BY created_at DESC`)
      .all<Recipient>();
    for (const u of r.results ?? []) {
      const e = normEmail(u.email);
      if (out.has(e)) out.get(e)!.locale = u.locale; // a lead who has an account: use their language
      else add(u);
    }
  }
  if (a.kind === "list") {
    for (const line of (a.emails ?? "").split(/[\n,;]+/)) {
      const p = parseAddress(line.trim());
      if (p.email) add({ email: p.email, name: p.name || null, locale: null, lead_id: null });
    }
  }
  const unsub = await db.prepare(`SELECT email FROM mail_unsubscribes`).all<{ email: string }>();
  for (const u of unsub.results ?? []) out.delete(u.email);
  return [...out.values()];
}

export async function audiencePreview(a: Audience) {
  const list = await audienceRecipients(a);
  const db = await getDB();
  const unsub = await db.prepare(`SELECT COUNT(*) AS n FROM mail_unsubscribes`).first<{ n: number }>();
  return { count: list.length, sample: list.slice(0, 5).map((r) => ({ email: r.email, name: r.name ?? "" })), unsubscribed: unsub?.n ?? 0 };
}

export type CampaignRow = {
  id: string;
  subject: string;
  body: string;
  language: string;
  audience: string;
  total: number;
  sent: number;
  failed: number;
  status: "sending" | "paused" | "sent";
  created_by: string | null;
  created_at: string;
  finished_at: string | null;
};

export async function listCampaigns() {
  const db = await getDB();
  const r = await db.prepare(`SELECT * FROM mail_campaigns ORDER BY created_at DESC LIMIT 200`).all<CampaignRow>();
  return r.results ?? [];
}

export async function getCampaign(id: string) {
  const db = await getDB();
  return db.prepare(`SELECT * FROM mail_campaigns WHERE id = ?`).bind(id).first<CampaignRow>();
}

export async function campaignRecipients(id: string) {
  const db = await getDB();
  const r = await db
    .prepare(`SELECT email, name, status, error, sent_at FROM mail_campaign_recipients WHERE campaign_id = ? ORDER BY status, email LIMIT 5000`)
    .bind(id)
    .all<{ email: string; name: string | null; status: string; error: string | null; sent_at: string | null }>();
  return r.results ?? [];
}

const langOf = (v: string | null | undefined, fallback: Locale): Locale =>
  (LOCALES as readonly string[]).includes(v ?? "") ? (v as Locale) : fallback;

/** One campaign email, ready for Resend. */
async function campaignEmail(c: { id: string; subject: string; body: string; language: string }, r: Recipient) {
  const lang = langOf(r.locale, langOf(c.language, "en"));
  const d = getDictionary(lang).email;
  const params = await unsubscribeParams(r.email);
  const prefix = lang === "en" ? "" : `/${lang}`;
  const page = `${SITE()}${prefix}/unsubscribe?${params}`;
  const oneClick = `${SITE()}/api/unsubscribe?${params}`;
  const body = personalize(c.body, r.name);
  const subject = personalize(c.subject, r.name);
  const html = layout(
    `${textToHtml(body)}`,
    "",
    {
      logo: `${SITE()}/logo.png`,
      footerHtml: `${escape(d.campaignFooter)} <a href="${escape(page)}" style="color:#64748b">${escape(d.unsubscribe)}</a>`,
    },
  );
  return {
    from: FROM(),
    to: [r.email],
    subject,
    html,
    text: `${body}\n\n--\n${d.campaignFooter}\n${d.unsubscribe}: ${page}`,
    reply_to: INBOX_ADDRESS(),
    headers: { "List-Unsubscribe": `<${oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}

export async function createCampaign(input: { subject: string; body: string; language: string; audience: Audience; by: string }) {
  const subject = input.subject.trim().slice(0, 250);
  const body = input.body.trim().slice(0, 20000);
  if (!subject || !body) throw new MailError("Write a subject and a message.", 400);
  const recipients = await audienceRecipients(input.audience);
  if (!recipients.length) throw new MailError("Nobody to send to: this audience has no email addresses.", 400);
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  await db
    .prepare(
      `INSERT INTO mail_campaigns (id, subject, body, language, audience, total, status, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, 'sending', ?, ?)`,
    )
    .bind(id, subject, body, langOf(input.language, "en"), JSON.stringify(input.audience), recipients.length, input.by, now)
    .run();
  for (let i = 0; i < recipients.length; i += 50) {
    await db.batch(
      recipients.slice(i, i + 50).map((r) =>
        db
          .prepare(`INSERT OR IGNORE INTO mail_campaign_recipients (campaign_id, email, name, locale, lead_id) VALUES (?, ?, ?, ?, ?)`)
          .bind(id, r.email, r.name, r.locale, r.lead_id),
      ),
    );
  }
  return id;
}

/** Send the next batch of a campaign (up to 50). Call again until "done". */
export async function sendCampaignBatch(id: string) {
  const db = await getDB();
  const c = await getCampaign(id);
  if (!c) throw new MailError("Campaign not found", 404);
  if (c.status === "sent") return { done: true, sent: c.sent, failed: c.failed, total: c.total };
  const pending = await db
    .prepare(`SELECT email, name, locale, lead_id FROM mail_campaign_recipients WHERE campaign_id = ? AND status = 'pending' ORDER BY email LIMIT 50`)
    .bind(id)
    .all<Recipient>();
  let list = pending.results ?? [];
  // Someone may have unsubscribed since the campaign was created.
  if (list.length) {
    const unsub = await db
      .prepare(`SELECT email FROM mail_unsubscribes WHERE email IN (${list.map(() => "?").join(",")})`)
      .bind(...list.map((r) => r.email))
      .all<{ email: string }>();
    const gone = new Set((unsub.results ?? []).map((u) => u.email));
    if (gone.size) {
      await db.batch(
        [...gone].map((e) =>
          db.prepare(`UPDATE mail_campaign_recipients SET status = 'skipped', error = 'Unsubscribed' WHERE campaign_id = ? AND email = ?`).bind(id, e),
        ),
      );
      list = list.filter((r) => !gone.has(r.email));
    }
  }
  if (list.length) {
    const emails = await Promise.all(list.map((r) => campaignEmail(c, r)));
    let results: { id: string }[] = [];
    try {
      const res = await resend<{ data?: { id: string }[] }>("POST", "/emails/batch", emails, `campaign-${id}-${list[0].email}-${list.length}`);
      results = res.data ?? [];
    } catch (err) {
      if (err instanceof MailError && err.status === 429 && err.retryAfter) throw err; // just slow down
      await db.prepare(`UPDATE mail_campaigns SET status = 'paused' WHERE id = ?`).bind(id).run();
      throw err;
    }
    const now = nowIso();
    const stmts: D1PreparedStatement[] = [];
    list.forEach((r, i) => {
      stmts.push(
        db
          .prepare(`UPDATE mail_campaign_recipients SET status = 'sent', sent_at = ?, error = NULL WHERE campaign_id = ? AND email = ?`)
          .bind(now, id, r.email),
        db
          .prepare(
            `INSERT INTO mail_messages (id, direction, contact_email, contact_name, from_email, to_email, subject, text, provider_id, campaign_id, by_email, created_at)
             VALUES (?, 'out', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(provider_id) DO NOTHING`,
          )
          .bind(newId(), r.email, r.name, INBOX_ADDRESS(), r.email, emails[i].subject, personalize(c.body, r.name), results[i]?.id ?? null, id, c.created_by, now),
      );
      if (r.lead_id)
        stmts.push(
          db
            .prepare(`INSERT INTO lead_activities (id, lead_id, type, text, by_email, created_at) VALUES (?, ?, 'email', ?, ?, ?)`)
            .bind(newId(), r.lead_id, `Campaign email: ${emails[i].subject}`, c.created_by, now),
          db.prepare(`UPDATE leads SET updated_at = ?, last_contact_at = ? WHERE id = ?`).bind(now, now, r.lead_id),
        );
    });
    for (let i = 0; i < stmts.length; i += 90) await db.batch(stmts.slice(i, i + 90));
  }
  const counts = await db
    .prepare(
      `SELECT SUM(status = 'sent') AS sent, SUM(status = 'failed') AS failed, SUM(status = 'pending') AS pending FROM mail_campaign_recipients WHERE campaign_id = ?`,
    )
    .bind(id)
    .first<{ sent: number; failed: number; pending: number }>();
  const done = !counts?.pending;
  await db
    .prepare(`UPDATE mail_campaigns SET sent = ?, failed = ?, status = ?, finished_at = ? WHERE id = ?`)
    .bind(counts?.sent ?? 0, counts?.failed ?? 0, done ? "sent" : "sending", done ? nowIso() : null, id)
    .run();
  return { done, sent: counts?.sent ?? 0, failed: counts?.failed ?? 0, total: c.total };
}

/** A test copy of a campaign to one address (not counted, no unsubscribe check). */
export async function sendCampaignTest(input: { subject: string; body: string; language: string }, to: string, name: string) {
  const e = await campaignEmail({ id: "test", ...input }, { email: normEmail(to), name, locale: null, lead_id: null });
  await resend("POST", "/emails", { ...e, subject: `[Test] ${e.subject}` });
}

