// In-site notifications for students: "your order is delivered / complete /
// cancelled".
// The text is not stored; the website writes it in the page's language from
// the type and the order.
import { getDB } from "@/lib/db";

export const NOTIFICATION_TYPES = ["delivered", "completed", "cancelled"] as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

export interface NotificationOut {
  _id: string;
  type: NotificationType;
  orderId: string;
  /** The order's paper type as stored (English label); translated on the page. */
  paperType?: string;
  createdAt: string;
  read: boolean;
}

/**
 * Notify the order's student. Orders without an account are skipped, and a
 * failure is logged but never blocks the status change.
 */
export async function notifyOrder(order: { _id: string; user?: { _id: string } }, type: NotificationType) {
  if (!order.user?._id) return;
  try {
    const db = await getDB();
    await db
      .prepare(`INSERT INTO notifications (id, user_id, order_id, type, created_at) VALUES (?, ?, ?, ?, ?)`)
      .bind(crypto.randomUUID().replace(/-/g, ""), order.user._id, order._id, type, new Date().toISOString())
      .run();
  } catch (err) {
    console.error("Notification failed:", err instanceof Error ? err.message : err);
  }
}

/** The latest notifications (orders in "Deleted orders" are left out). */
export async function listNotifications(userId: string, limit = 20) {
  const db = await getDB();
  const { results } = await db
    .prepare(
      `SELECT n.id, n.type, n.order_id, n.created_at, n.read_at, o.paper_type, o.service
       FROM notifications n JOIN orders o ON o.id = n.order_id
       WHERE n.user_id = ? AND o.deleted_at IS NULL
       ORDER BY n.created_at DESC LIMIT ?`,
    )
    .bind(userId, limit)
    .all<{
      id: string;
      type: NotificationType;
      order_id: string;
      created_at: string;
      read_at: string | null;
      paper_type: string | null;
      service: string | null;
    }>();
  const items: NotificationOut[] = results.map((r) => ({
    _id: r.id,
    type: r.type,
    orderId: r.order_id,
    paperType: r.paper_type ?? r.service ?? undefined,
    createdAt: r.created_at,
    read: !!r.read_at,
  }));
  return { items, unread: items.filter((n) => !n.read).length };
}

/** Mark the given notifications (or all of them) as read. */
export async function markNotificationsRead(userId: string, ids?: string[]) {
  const db = await getDB();
  const now = new Date().toISOString();
  if (!ids) {
    await db.prepare(`UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL`).bind(now, userId).run();
    return;
  }
  const list = ids.filter((id) => /^[0-9a-f]{32}$/.test(id)).slice(0, 50);
  if (list.length === 0) return;
  await db
    .prepare(
      `UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL AND id IN (${list.map(() => "?").join(",")})`,
    )
    .bind(now, userId, ...list)
    .run();
}
