// Orders and their files in D1 + R2. API responses keep the shape the pages
// already use (`_id`, camelCase, attachments/deliverables arrays).
import { getDB, getFiles, newId, nowIso } from "@/lib/db";

export const ORDER_STATUSES = ["pending", "in-progress", "completed", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const MAX_FILE_MB = 25;

type OrderRow = {
  id: string;
  user_id: string | null;
  full_name: string | null;
  email: string | null;
  whatsapp: string | null;
  service: string | null;
  package_type: string | null;
  word_count: number | null;
  deadline: string | null;
  budget: number | null;
  academic_level: string | null;
  language: string | null;
  subject: string | null;
  paper_type: string | null;
  references_count: number | null;
  citation_style: string | null;
  writer_tier: string | null;
  assigned_writer: string | null;
  description: string | null;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
  user_email?: string | null;
  user_name?: string | null;
};

type FileRow = {
  id: string;
  order_id: string;
  kind: "attachment" | "deliverable";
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

function orderOut(o: OrderRow, files: FileRow[]) {
  const mine = files.filter((f) => f.order_id === o.id);
  return {
    _id: o.id,
    user: o.user_id ? { _id: o.user_id, email: o.user_email ?? undefined, name: o.user_name ?? undefined } : undefined,
    fullName: o.full_name ?? undefined,
    email: o.email ?? undefined,
    whatsapp: o.whatsapp ?? undefined,
    service: o.service ?? undefined,
    packageType: o.package_type ?? undefined,
    wordCount: o.word_count ?? undefined,
    deadline: o.deadline ?? undefined,
    budget: o.budget ?? undefined,
    academicLevel: o.academic_level ?? undefined,
    language: o.language ?? undefined,
    subject: o.subject ?? undefined,
    paperType: o.paper_type ?? undefined,
    references: o.references_count ?? undefined,
    citationStyle: o.citation_style ?? undefined,
    writerTier: o.writer_tier ?? undefined,
    assignedWriter: o.assigned_writer ?? undefined,
    description: o.description ?? undefined,
    attachments: mine.filter((f) => f.kind === "attachment").map(fileOut),
    deliverables: mine.filter((f) => f.kind === "deliverable").map(fileOut),
    status: o.status,
    createdAt: o.created_at,
    updatedAt: o.updated_at,
  };
}

export type OrderOut = ReturnType<typeof orderOut>;

const SELECT = `SELECT o.*, u.email AS user_email, u.name AS user_name FROM orders o LEFT JOIN users u ON u.id = o.user_id`;

async function withFiles(rows: OrderRow[]) {
  if (rows.length === 0) return [];
  const db = await getDB();
  // D1 limits bound parameters per query, so fetch files in chunks.
  const files: FileRow[] = [];
  for (let i = 0; i < rows.length; i += 90) {
    const ids = rows.slice(i, i + 90).map((r) => r.id);
    const res = await db
      .prepare(`SELECT * FROM order_files WHERE order_id IN (${ids.map(() => "?").join(",")}) ORDER BY uploaded_at`)
      .bind(...ids)
      .all<FileRow>();
    files.push(...res.results);
  }
  return rows.map((r) => orderOut(r, files));
}

export async function listAllOrders() {
  const db = await getDB();
  const { results } = await db.prepare(`${SELECT} ORDER BY o.created_at DESC`).all<OrderRow>();
  return withFiles(results);
}

export async function listOrdersForUser(userId: string) {
  const db = await getDB();
  const { results } = await db
    .prepare(`${SELECT} WHERE o.user_id = ? ORDER BY o.created_at DESC`)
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
  fullName?: string;
  email?: string;
  whatsapp?: string;
  service?: string;
  packageType?: string;
  wordCount: number;
  deadline?: string | null;
  budget: number;
  academicLevel?: string;
  language?: string;
  subject?: string;
  paperType?: string;
  references: number;
  citationStyle?: string;
  writerTier?: string;
  description?: string;
};

export async function createOrder(o: NewOrder) {
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  await db
    .prepare(
      `INSERT INTO orders (id, user_id, full_name, email, whatsapp, service, package_type, word_count, deadline, budget,
        academic_level, language, subject, paper_type, references_count, citation_style, writer_tier, description,
        status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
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
      now,
      now,
    )
    .run();
  return id;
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
  const res = await db.prepare(`UPDATE orders SET ${sets.join(", ")} WHERE id = ?`).bind(...values, id).run();
  return res.meta.changes ? getOrder(id) : null;
}

/** Keep the original name but drop anything that could break a header or path. */
export function cleanFilename(name: string) {
  const cleaned = name
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(-150);
  return cleaned || "file";
}

/** Store an uploaded file in R2 and record it against the order. */
export async function addOrderFile(orderId: string, kind: "attachment" | "deliverable", file: File) {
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
      `INSERT INTO order_files (id, order_id, kind, r2_key, filename, size, content_type, uploaded_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, orderId, kind, key, filename, file.size, file.type || null, nowIso())
    .run();
  return id;
}

export async function getOrderFile(fileId: string) {
  const db = await getDB();
  return db
    .prepare(
      `SELECT f.*, o.user_id AS owner_id FROM order_files f JOIN orders o ON o.id = f.order_id WHERE f.id = ?`,
    )
    .bind(fileId)
    .first<FileRow & { owner_id: string | null }>();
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
