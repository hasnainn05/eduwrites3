// Orders and their files in D1 + R2. API responses keep the shape the pages
// already use (`_id`, camelCase, attachments/deliverables arrays).
import { afterResponse, getDB, getFiles, newId, nowIso } from "@/lib/db";
import { asCurrency, type Currency } from "@/lib/currency";
import { revisionUntil } from "@/lib/revisionWindow";

/**
 * unpaid → pending → in-progress → delivered ⇄ revision → completed (or cancelled).
 * "unpaid": placed, waiting for the Stripe payment (cancelled after UNPAID_DAYS).
 * "pending": paid, not started yet; or paid by bank transfer with the receipt
 *   sent, waiting for the team to confirm the payment (paymentChoice
 *   "bank_transfer" and no payment yet).
 * "delivered": files sent, the student may ask for a revision.
 * "revision": the student asked for changes; the team is working on them.
 * "completed": closed by the team; no more revisions.
 */
export const ORDER_STATUSES = ["unpaid", "pending", "in-progress", "delivered", "revision", "completed", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

/** Revision requests per order, and files per revision. */
export const MAX_REVISION_FILES = 10;
export const REVISION_MESSAGE_MIN = 10;
export const REVISION_MESSAGE_MAX = 5000;

/** Files per delivery, and the longest message the team can send with one. */
export const MAX_DELIVERY_FILES = 10;
export const DELIVERY_MESSAGE_MAX = 5000;
/** Statuses an order can be delivered from (again after a revision, or with extra files). */
export const DELIVERABLE_FROM: OrderStatus[] = ["pending", "in-progress", "revision", "delivered"];

export const MAX_FILE_MB = 25;

/** Unpaid orders are cancelled after this many days. */
export const UNPAID_DAYS = 7;

/** Deleted orders stay in "Deleted orders" this long, then are removed for good. */
export const DELETE_AFTER_DAYS = 3;
const DELETE_AFTER_MS = DELETE_AFTER_DAYS * 24 * 60 * 60 * 1000;

type OrderRow = {
  id: string;
  user_id: string | null;
  full_name: string | null;
  email: string | null;
  whatsapp: string | null;
  service: string | null;
  order_type: string | null;
  currency: string | null;
  locale: string | null;
  package_type: string | null;
  word_count: number | null;
  deadline: string | null;
  budget: number | null;
  academic_level: string | null;
  language: string | null;
  subject: string | null;
  subject_detail?: string | null;
  paper_type: string | null;
  references_count: number | null;
  citation_style: string | null;
  writer_tier: string | null;
  assigned_writer: string | null;
  description: string | null;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  deleted_by?: string | null;
  paid_at?: string | null;
  amount_paid?: number | null;
  paid_currency?: string | null;
  payment_method?: string | null;
  stripe_session_id?: string | null;
  stripe_payment_intent?: string | null;
  checkout_attempt?: number | null;
  payment_choice?: string | null;
  receipt_at?: string | null;
  user_email?: string | null;
  user_name?: string | null;
};

type FileRow = {
  id: string;
  order_id: string;
  kind: "attachment" | "deliverable" | "revision" | "receipt";
  revision_id?: string | null;
  delivery_id?: string | null;
  r2_key: string;
  filename: string;
  size: number | null;
  content_type: string | null;
  uploaded_at: string;
};

const fileOut = (f: FileRow) => ({
  _id: f.id,
  url: `/api/files/${f.id}`,
  filename: f.filename,
  size: f.size ?? undefined,
  uploadedAt: f.uploaded_at,
});

type RevisionRow = { id: string; order_id: string; message: string; created_at: string };
type DeliveryRow = RevisionRow;

/**
 * The team's deliveries, oldest first, each with its message and files.
 * Files uploaded before deliveries existed are shown as one delivery
 * without a message.
 */
function deliveriesOf(orderId: string, files: FileRow[], deliveries: DeliveryRow[]) {
  const out = deliveries
    .filter((d) => d.order_id === orderId)
    .map((d) => ({
      _id: d.id,
      message: d.message,
      createdAt: d.created_at,
      files: files.filter((f) => f.kind === "deliverable" && f.delivery_id === d.id).map(fileOut),
    }));
  const known = new Set(out.map((d) => d._id));
  const loose = files.filter((f) => f.kind === "deliverable" && !(f.delivery_id && known.has(f.delivery_id)));
  if (loose.length) out.push({ _id: "earlier", message: "", createdAt: loose[0].uploaded_at, files: loose.map(fileOut) });
  return out.filter((d) => d.files.length || d.message).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

function orderOut(o: OrderRow, files: FileRow[], revisions: RevisionRow[] = [], deliveries: DeliveryRow[] = []) {
  const mine = files.filter((f) => f.order_id === o.id);
  return {
    _id: o.id,
    user: o.user_id ? { _id: o.user_id, email: o.user_email ?? undefined, name: o.user_name ?? undefined } : undefined,
    fullName: o.full_name ?? undefined,
    email: o.email ?? undefined,
    whatsapp: o.whatsapp ?? undefined,
    service: o.service ?? undefined,
    orderType: o.order_type === "editing" ? "editing" : "writing",
    currency: asCurrency(o.currency),
    locale: o.locale ?? "en",
    packageType: o.package_type ?? undefined,
    wordCount: o.word_count ?? undefined,
    deadline: o.deadline ?? undefined,
    budget: o.budget ?? undefined,
    academicLevel: o.academic_level ?? undefined,
    language: o.language ?? undefined,
    subject: o.subject ?? undefined,
    /** The student's specific field or research area (optional). */
    subjectDetail: o.subject_detail ?? undefined,
    paperType: o.paper_type ?? undefined,
    references: o.references_count ?? undefined,
    citationStyle: o.citation_style ?? undefined,
    writerTier: o.writer_tier ?? undefined,
    assignedWriter: o.assigned_writer ?? undefined,
    description: o.description ?? undefined,
    attachments: mine.filter((f) => f.kind === "attachment").map(fileOut),
    deliverables: mine.filter((f) => f.kind === "deliverable").map(fileOut),
    /** What the team sent, oldest first: a message and files each time. */
    deliveries: deliveriesOf(o.id, mine, deliveries),
    /** The student's revision requests, oldest first, each with its files. */
    revisions: revisions
      .filter((r) => r.order_id === o.id)
      .map((r) => ({
        _id: r.id,
        message: r.message,
        createdAt: r.created_at,
        files: mine.filter((f) => f.kind === "revision" && f.revision_id === r.id).map(fileOut),
      })),
    status: o.status,
    /** Set once the order is paid (Stripe, or marked paid by the team). */
    payment: o.paid_at
      ? {
          paidAt: o.paid_at,
          amount: o.amount_paid ?? o.budget ?? 0,
          currency: asCurrency(o.paid_currency),
          method: o.payment_method ?? "stripe",
          stripePaymentIntent: o.stripe_payment_intent ?? undefined,
        }
      : undefined,
    /** "card" (Stripe) or "bank_transfer"; unset for orders placed without payment. */
    paymentChoice: o.payment_choice === "bank_transfer" ? "bank_transfer" : o.payment_choice === "card" ? "card" : undefined,
    /** When the student sent the bank transfer receipt, and the receipt files. */
    receiptAt: o.receipt_at ?? undefined,
    receipts: mine.filter((f) => f.kind === "receipt").map(fileOut),
    createdAt: o.created_at,
    updatedAt: o.updated_at,
    deletedAt: o.deleted_at ?? undefined,
    deletedBy: o.deleted_by ?? undefined,
    purgeAt: o.deleted_at ? new Date(Date.parse(o.deleted_at) + DELETE_AFTER_MS).toISOString() : undefined,
  };
}

export type OrderOut = ReturnType<typeof orderOut>;

const SELECT = `SELECT o.*, u.email AS user_email, u.name AS user_name FROM orders o LEFT JOIN users u ON u.id = o.user_id`;

async function withFiles(rows: OrderRow[]) {
  if (rows.length === 0) return [];
  const db = await getDB();
  // D1 limits bound parameters per query, so fetch files in chunks.
  const files: FileRow[] = [];
  const revisions: RevisionRow[] = [];
  const deliveries: DeliveryRow[] = [];
  for (let i = 0; i < rows.length; i += 90) {
    const ids = rows.slice(i, i + 90).map((r) => r.id);
    const marks = ids.map(() => "?").join(",");
    const [f, r, d] = await db.batch([
      db.prepare(`SELECT * FROM order_files WHERE order_id IN (${marks}) ORDER BY uploaded_at`).bind(...ids),
      db.prepare(`SELECT * FROM revisions WHERE order_id IN (${marks}) ORDER BY created_at`).bind(...ids),
      db.prepare(`SELECT * FROM deliveries WHERE order_id IN (${marks}) ORDER BY created_at`).bind(...ids),
    ]);
    files.push(...(f.results as FileRow[]));
    revisions.push(...(r.results as RevisionRow[]));
    deliveries.push(...(d.results as DeliveryRow[]));
  }
  return rows.map((r) => orderOut(r, files, revisions, deliveries));
}

export async function listAllOrders() {
  await purgeExpiredOrders();
  await cancelStaleUnpaid();
  await autoCompleteDelivered();
  const db = await getDB();
  const { results } = await db
    .prepare(`${SELECT} WHERE o.deleted_at IS NULL ORDER BY o.created_at DESC`)
    .all<OrderRow>();
  return withFiles(results);
}

/** Orders in "Deleted orders", most recently deleted first. */
export async function listDeletedOrders() {
  await purgeExpiredOrders();
  const db = await getDB();
  const { results } = await db
    .prepare(`${SELECT} WHERE o.deleted_at IS NOT NULL ORDER BY o.deleted_at DESC`)
    .all<OrderRow>();
  return withFiles(results);
}

export async function listOrdersForUser(userId: string) {
  await cancelStaleUnpaid();
  await autoCompleteDelivered();
  const db = await getDB();
  const { results } = await db
    .prepare(`${SELECT} WHERE o.user_id = ? AND o.deleted_at IS NULL ORDER BY o.created_at DESC`)
    .bind(userId)
    .all<OrderRow>();
  return withFiles(results);
}

export async function getOrder(id: string) {
  const db = await getDB();
  const row = await db.prepare(`${SELECT} WHERE o.id = ?`).bind(id).first<OrderRow>();
  return row ? (await withFiles([row]))[0] : null;
}

export type NewOrder = {
  userId: string;
  /** Random id from the browser for this checkout; repeats return the same order. */
  clientRef?: string;
  fullName?: string;
  email?: string;
  whatsapp?: string;
  service?: string;
  orderType: "writing" | "editing";
  currency: Currency;
  locale: string;
  packageType?: string;
  wordCount: number;
  deadline?: string | null;
  budget: number;
  academicLevel?: string;
  language?: string;
  subject?: string;
  subjectDetail?: string;
  paperType?: string;
  references: number;
  citationStyle?: string;
  writerTier?: string;
  description?: string;
  /** "unpaid" when the student pays online or by bank transfer; "pending" when payments are off. */
  status?: "unpaid" | "pending";
  paymentChoice?: "card" | "bank_transfer";
};

export async function createOrder(o: NewOrder) {
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  await db
    .prepare(
      `INSERT INTO orders (id, user_id, full_name, email, whatsapp, service, package_type, word_count, deadline, budget,
        academic_level, language, subject, paper_type, references_count, citation_style, writer_tier, description,
        status, created_at, updated_at, client_ref, order_type, currency, locale, payment_choice, subject_detail)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      id,
      o.userId,
      o.fullName ?? null,
      o.email ?? null,
      o.whatsapp ?? null,
      o.service ?? null,
      o.packageType ?? null,
      o.wordCount,
      o.deadline ?? null,
      o.budget,
      o.academicLevel ?? null,
      o.language ?? null,
      o.subject ?? null,
      o.paperType ?? null,
      o.references,
      o.citationStyle ?? null,
      o.writerTier ?? null,
      o.description ?? null,
      o.status ?? "pending",
      now,
      now,
      o.clientRef ?? null,
      o.orderType,
      o.currency,
      o.locale,
      o.paymentChoice ?? null,
      o.subjectDetail ?? null,
    )
    .run();
  return id;
}

/** The order a user already placed with this checkout id, if any. */
export async function findOrderByClientRef(userId: string, clientRef: string) {
  const db = await getDB();
  const row = await db
    .prepare(`SELECT id FROM orders WHERE user_id = ? AND client_ref = ?`)
    .bind(userId, clientRef)
    .first<{ id: string }>();
  return row?.id ?? null;
}

export async function updateOrder(id: string, patch: { status?: OrderStatus; assignedWriter?: string }) {
  const db = await getDB();
  const sets: string[] = [];
  const values: unknown[] = [];
  if (patch.status !== undefined) {
    sets.push("status = ?");
    values.push(patch.status);
  }
  if (patch.assignedWriter !== undefined) {
    sets.push("assigned_writer = ?");
    values.push(patch.assignedWriter);
  }
  if (sets.length === 0) return getOrder(id);
  sets.push("updated_at = ?");
  values.push(nowIso());
  const res = await db
    .prepare(`UPDATE orders SET ${sets.join(", ")} WHERE id = ?`)
    .bind(...values, id)
    .run();
  return res.meta.changes ? getOrder(id) : null;
}

/** Keep the original name but drop anything that could break a header or path. */
function cleanFilename(name: string) {
  const cleaned = name
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(-150);
  return cleaned || "file";
}

/** Store an uploaded file in R2 and record it against the order. */
export async function addOrderFile(
  orderId: string,
  kind: "attachment" | "deliverable" | "revision" | "receipt",
  file: File,
  revisionId?: string,
  deliveryId?: string,
) {
  const bucket = await getFiles();
  const db = await getDB();
  const id = newId();
  const filename = cleanFilename(file.name);
  const key = `orders/${orderId}/${kind}s/${id}`;
  await bucket.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type || "application/octet-stream" },
  });
  await db
    .prepare(
      `INSERT INTO order_files (id, order_id, kind, r2_key, filename, size, content_type, uploaded_at, revision_id, delivery_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, orderId, kind, key, filename, file.size, file.type || null, nowIso(), revisionId ?? null, deliveryId ?? null)
    .run();
  return id;
}

export async function getOrderFile(fileId: string) {
  const db = await getDB();
  return db
    .prepare(
      `SELECT f.*, o.user_id AS owner_id, o.deleted_at AS order_deleted_at FROM order_files f JOIN orders o ON o.id = f.order_id WHERE f.id = ?`,
    )
    .bind(fileId)
    .first<FileRow & { owner_id: string | null; order_deleted_at: string | null }>();
}

export async function deleteOrderFile(fileId: string) {
  const file = await getOrderFile(fileId);
  if (!file) return false;
  await (await getFiles()).delete(file.r2_key);
  await (await getDB()).prepare(`DELETE FROM order_files WHERE id = ?`).bind(fileId).run();
  return true;
}

/** Validate an uploaded form field as a file within the size limit. */
export function checkUpload(value: FormDataEntryValue | null): File | string | null {
  if (!value || typeof value === "string") return null;
  if (value.size === 0) return null;
  if (value.size > MAX_FILE_MB * 1024 * 1024) return `Files must be ${MAX_FILE_MB} MB or smaller.`;
  return value;
}

/** Move an order to "Deleted orders". It is removed for good after DELETE_AFTER_DAYS. */
export async function softDeleteOrder(orderId: string, by?: string) {
  const db = await getDB();
  const res = await db
    .prepare(`UPDATE orders SET deleted_at = ?, deleted_by = ? WHERE id = ? AND deleted_at IS NULL`)
    .bind(nowIso(), by ?? null, orderId)
    .run();
  return res.meta.changes > 0;
}

/** Bring an order back from "Deleted orders". */
export async function restoreOrder(orderId: string) {
  const db = await getDB();
  const res = await db
    .prepare(`UPDATE orders SET deleted_at = NULL, deleted_by = NULL WHERE id = ? AND deleted_at IS NOT NULL`)
    .bind(orderId)
    .run();
  return res.meta.changes > 0;
}

/** Permanently delete an order with all its files (R2 objects included). */
export async function hardDeleteOrder(orderId: string) {
  const db = await getDB();
  const { results } = await db
    .prepare(`SELECT r2_key FROM order_files WHERE order_id = ?`)
    .bind(orderId)
    .all<{ r2_key: string }>();
  if (results.length) await (await getFiles()).delete(results.map((r) => r.r2_key));
  const [, , , , res] = await db.batch([
    db.prepare(`DELETE FROM order_files WHERE order_id = ?`).bind(orderId),
    db.prepare(`DELETE FROM revisions WHERE order_id = ?`).bind(orderId),
    db.prepare(`DELETE FROM deliveries WHERE order_id = ?`).bind(orderId),
    db.prepare(`DELETE FROM notifications WHERE order_id = ?`).bind(orderId),
    db.prepare(`DELETE FROM orders WHERE id = ?`).bind(orderId),
  ]);
  return (res?.meta?.changes ?? 0) > 0;
}

/** Remove orders that have been in "Deleted orders" for DELETE_AFTER_DAYS. */
async function purgeExpiredOrders() {
  try {
    const db = await getDB();
    const cutoff = new Date(Date.now() - DELETE_AFTER_MS).toISOString();
    const { results } = await db
      .prepare(`SELECT id FROM orders WHERE deleted_at IS NOT NULL AND deleted_at <= ? LIMIT 50`)
      .bind(cutoff)
      .all<{ id: string }>();
    for (const r of results) await hardDeleteOrder(r.id);
  } catch (err) {
    console.error("Purging deleted orders failed:", err instanceof Error ? err.message : err);
  }
}

/**
 * A student asks for a revision of a delivered order: saves the request and
 * its files, and moves the order to "revision". Only a "delivered" order
 * qualifies (the check and the status change happen in one statement, so
 * two quick submissions can't both go through).
 */
export async function requestRevision(orderId: string, message: string, files: File[]) {
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  const [, update] = await db.batch([
    db
      .prepare(
        `INSERT INTO revisions (id, order_id, message, created_at)
         SELECT ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM orders WHERE id = ? AND status = 'delivered' AND deleted_at IS NULL)`,
      )
      .bind(id, orderId, message, now, orderId),
    db
      .prepare(`UPDATE orders SET status = 'revision', updated_at = ? WHERE id = ? AND status = 'delivered' AND deleted_at IS NULL`)
      .bind(now, orderId),
  ]);
  if (!update?.meta?.changes) return null;
  for (const file of files) await addOrderFile(orderId, "revision", file, id);
  return getOrder(orderId);
}

/**
 * The team delivers an order: saves the message and files as one delivery
 * and moves the order to "delivered". Works from pending, in progress,
 * revision, and delivered (to send more files). The status check and change
 * happen in one statement. Returns null if the order can't be delivered now.
 */
export async function deliverOrder(orderId: string, message: string, files: File[]) {
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  const from = DELIVERABLE_FROM.map((s) => `'${s}'`).join(", ");
  const [, update] = await db.batch([
    db
      .prepare(
        `INSERT INTO deliveries (id, order_id, message, created_at)
         SELECT ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM orders WHERE id = ? AND status IN (${from}) AND deleted_at IS NULL)`,
      )
      .bind(id, orderId, message, now, orderId),
    db
      .prepare(`UPDATE orders SET status = 'delivered', updated_at = ? WHERE id = ? AND status IN (${from}) AND deleted_at IS NULL`)
      .bind(now, orderId),
  ]);
  if (!update?.meta?.changes) return null;
  for (const file of files) await addOrderFile(orderId, "deliverable", file, undefined, id);
  return getOrder(orderId);
}

/** Remember the Stripe Checkout session made for an order (and count attempts). */
export async function setCheckoutSession(orderId: string, sessionId: string) {
  const db = await getDB();
  await db
    .prepare(`UPDATE orders SET stripe_session_id = ?, checkout_attempt = checkout_attempt + 1, updated_at = ? WHERE id = ?`)
    .bind(sessionId, nowIso(), orderId)
    .run();
}

/** The Stripe Checkout session last made for an order, and how many were made. */
export async function getCheckoutInfo(orderId: string) {
  const db = await getDB();
  return db
    .prepare(`SELECT stripe_session_id, checkout_attempt FROM orders WHERE id = ?`)
    .bind(orderId)
    .first<{ stripe_session_id: string | null; checkout_attempt: number }>();
}

/**
 * Record a payment and move the order to "in-progress" (Active): from
 * "unpaid" (card), or from "pending" (a bank transfer the team confirmed).
 * Only the first call changes anything, so the webhook and the student's
 * return can both report the same payment. Returns the order if this call
 * marked it paid, otherwise null.
 */
export async function markOrderPaid(
  orderId: string,
  p: {
    amount: number;
    currency: string;
    method: "stripe" | "manual" | "bank_transfer";
    sessionId?: string;
    paymentIntent?: string;
  },
) {
  const db = await getDB();
  const now = nowIso();
  const res = await db
    .prepare(
      // Paid (or a bank transfer confirmed by the team): work starts right away.
      `UPDATE orders SET status = 'in-progress', paid_at = ?, amount_paid = ?, paid_currency = ?, payment_method = ?,
        stripe_session_id = COALESCE(?, stripe_session_id), stripe_payment_intent = COALESCE(?, stripe_payment_intent), updated_at = ?
       WHERE id = ? AND paid_at IS NULL AND deleted_at IS NULL
         AND (status = 'unpaid' OR (status = 'pending' AND payment_choice = 'bank_transfer'))`,
    )
    .bind(
      now,
      p.amount,
      asCurrency(p.currency),
      p.method,
      p.sessionId ?? null,
      p.paymentIntent ?? null,
      now,
      orderId,
    )
    .run();
  return res.meta.changes ? getOrder(orderId) : null;
}

/** Cancel orders left unpaid for UNPAID_DAYS (no emails: nothing was charged). */
async function cancelStaleUnpaid() {
  try {
    const db = await getDB();
    const cutoff = new Date(Date.now() - UNPAID_DAYS * 24 * 60 * 60 * 1000).toISOString();
    await db
      // updated_at: a rejected receipt gives the student another UNPAID_DAYS.
      .prepare(`UPDATE orders SET status = 'cancelled', updated_at = ? WHERE status = 'unpaid' AND updated_at <= ?`)
      .bind(nowIso(), cutoff)
      .run();
  } catch (err) {
    console.error("Cancelling unpaid orders failed:", err instanceof Error ? err.message : err);
  }
}

/**
 * Delivered orders whose revision window has passed (lib/revisionWindow.ts:
 * 5, 7 or 14 days after the latest delivery, by size) with no revision
 * request: mark them completed and tell the student, as when the team does it.
 */
async function autoCompleteDelivered() {
  try {
    const db = await getDB();
    const { results } = await db
      .prepare(
        `SELECT o.id, o.word_count, o.updated_at,
                (SELECT MAX(created_at) FROM deliveries d WHERE d.order_id = o.id) AS delivered_at
           FROM orders o WHERE o.status = 'delivered' AND o.deleted_at IS NULL`,
      )
      .all<{ id: string; word_count: number | null; updated_at: string; delivered_at: string | null }>();
    const now = Date.now();
    const due = results.filter((r) => {
      const until = revisionUntil(r.delivered_at ?? r.updated_at, r.word_count ?? 0);
      return until !== null && Date.parse(until) <= now;
    });
    if (!due.length) return;
    const [{ notifyOrder }, { sendOrderCompletedEmail }] = await Promise.all([
      import("@/lib/notifications"),
      import("@/lib/orderEmails"),
    ]);
    for (const r of due.slice(0, 25)) {
      const res = await db
        .prepare(`UPDATE orders SET status = 'completed', updated_at = ? WHERE id = ? AND status = 'delivered'`)
        .bind(nowIso(), r.id)
        .run();
      if (!res.meta.changes) continue;
      const order = await getOrder(r.id);
      if (!order) continue;
      await notifyOrder(order, "completed");
      await afterResponse(sendOrderCompletedEmail(order));
    }
  } catch (err) {
    console.error("Completing delivered orders failed:", err instanceof Error ? err.message : err);
  }
}

/** The student picks how to pay an unpaid order ("card" or "bank_transfer"). */
export async function setPaymentChoice(orderId: string, choice: "card" | "bank_transfer") {
  const db = await getDB();
  await db
    .prepare(`UPDATE orders SET payment_choice = ?, updated_at = ? WHERE id = ? AND status = 'unpaid'`)
    .bind(choice, nowIso(), orderId)
    .run();
}

/**
 * The student sent a bank transfer and uploads its receipt: the order moves
 * from "unpaid" to "pending" (the team then confirms the payment). The status
 * check and change are one statement, so only one upload goes through.
 */
export async function submitReceipt(orderId: string, files: File[]) {
  const db = await getDB();
  const now = nowIso();
  const res = await db
    .prepare(
      `UPDATE orders SET status = 'pending', payment_choice = 'bank_transfer', receipt_at = ?, updated_at = ?
       WHERE id = ? AND status = 'unpaid' AND deleted_at IS NULL`,
    )
    .bind(now, now, orderId)
    .run();
  if (!res.meta.changes) return null;
  for (const file of files) await addOrderFile(orderId, "receipt", file);
  return getOrder(orderId);
}

/** The team couldn't find the transfer: back to "unpaid" so the student can send it again (or pay by card). */
export async function rejectReceipt(orderId: string) {
  const db = await getDB();
  const res = await db
    .prepare(
      `UPDATE orders SET status = 'unpaid', receipt_at = NULL, updated_at = ?
       WHERE id = ? AND status = 'pending' AND payment_choice = 'bank_transfer' AND paid_at IS NULL AND deleted_at IS NULL`,
    )
    .bind(nowIso(), orderId)
    .run();
  return res.meta.changes ? getOrder(orderId) : null;
}
