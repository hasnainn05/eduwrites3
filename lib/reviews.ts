import { getDB } from "@/lib/db";

// Student reviews (Admin → Reviews). A student can review each completed
// order once; the review appears on the website only after the team ticks
// "Show on website". The website shows published reviews newest first, then
// the example reviews in lib/homeContent.ts, up to REVIEWS_SHOWN in total.

export const REVIEWS_SHOWN = 16;
export const REVIEW_MIN = 10;
export const REVIEW_MAX = 1500;
export const REVIEW_NAME_MAX = 60;

type Row = {
  id: string;
  order_id: string;
  user_id: string | null;
  name: string;
  rating: number;
  content: string;
  paper: string | null;
  level: string | null;
  published: number;
  published_at: string | null;
  seen_at: string | null;
  created_at: string;
  updated_at: string;
};

const out = (r: Row) => ({
  _id: r.id,
  orderId: r.order_id,
  name: r.name,
  rating: r.rating,
  content: r.content,
  paper: r.paper ?? "",
  level: r.level ?? "",
  published: Boolean(r.published),
  publishedAt: r.published_at,
  seen: Boolean(r.seen_at),
  createdAt: r.created_at,
});

export type ReviewOut = ReturnType<typeof out>;

/** "Sarah Johnson" → "Sarah J." (the website shows first name and initial). */
export function shortName(full: string) {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  return parts.length === 1 ? parts[0] : `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

export async function getReviewForOrder(orderId: string) {
  const db = await getDB();
  const r = await db.prepare(`SELECT * FROM reviews WHERE order_id = ?`).bind(orderId).first<Row>();
  return r ? out(r) : null;
}

/** Reviews of these orders, by order id (for the student's profile). */
export async function reviewsForOrders(orderIds: string[]) {
  const map = new Map<string, ReviewOut>();
  if (!orderIds.length) return map;
  const db = await getDB();
  for (let i = 0; i < orderIds.length; i += 90) {
    const ids = orderIds.slice(i, i + 90);
    const { results } = await db
      .prepare(`SELECT * FROM reviews WHERE order_id IN (${ids.map(() => "?").join(",")})`)
      .bind(...ids)
      .all<Row>();
    for (const r of results) map.set(r.order_id, out(r));
  }
  return map;
}

export async function createReview(r: {
  orderId: string;
  userId: string;
  name: string;
  rating: number;
  content: string;
  paper?: string;
  level?: string;
}) {
  const db = await getDB();
  const now = new Date().toISOString();
  const id = crypto.randomUUID().replace(/-/g, "");
  const res = await db
    .prepare(
      `INSERT INTO reviews (id, order_id, user_id, name, rating, content, paper, level, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(order_id) DO NOTHING`,
    )
    .bind(id, r.orderId, r.userId, r.name, r.rating, r.content, r.paper ?? null, r.level ?? null, now, now)
    .run();
  return res.meta.changes ? getReviewForOrder(r.orderId) : null;
}

/** Admin: every review, newest first. */
export async function listReviews() {
  const db = await getDB();
  const { results } = await db.prepare(`SELECT * FROM reviews ORDER BY created_at DESC`).all<Row>();
  return results.map(out);
}

/** Admin opened the Reviews page: new reviews are no longer "new". */
export async function markReviewsSeen() {
  const db = await getDB();
  await db.prepare(`UPDATE reviews SET seen_at = ? WHERE seen_at IS NULL`).bind(new Date().toISOString()).run();
}

export async function setReviewPublished(id: string, published: boolean) {
  const db = await getDB();
  const now = new Date().toISOString();
  await db
    .prepare(
      `UPDATE reviews SET published = ?, published_at = CASE WHEN ? THEN COALESCE(published_at, ?) ELSE NULL END, updated_at = ? WHERE id = ?`,
    )
    .bind(published ? 1 : 0, published ? 1 : 0, now, now, id)
    .run();
  const r = await db.prepare(`SELECT * FROM reviews WHERE id = ?`).bind(id).first<Row>();
  return r ? out(r) : null;
}

export async function deleteReview(id: string) {
  const db = await getDB();
  await db.prepare(`DELETE FROM reviews WHERE id = ?`).bind(id).run();
}

/** Website: published reviews, newest first (by when the review was written). */
export async function publishedReviews(limit = REVIEWS_SHOWN) {
  const db = await getDB();
  const { results } = await db
    .prepare(`SELECT * FROM reviews WHERE published = 1 ORDER BY created_at DESC LIMIT ?`)
    .bind(limit)
    .all<Row>();
  return results.map((r) => ({
    name: r.name,
    rating: r.rating,
    content: r.content,
    paper: r.paper ?? "",
    level: r.level ?? "",
    createdAt: r.created_at,
  }));
}
