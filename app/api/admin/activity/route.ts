import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * Admin panel live refresh: a short stamp that changes whenever anything
 * about orders changes (new order, status, revision, files, deletes), plus
 * the newest order and revision so the panel can announce them. Cheap
 * enough to ask every few seconds.
 */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  const db = await getDB();
  const [stats, order, revision] = await db.batch([
    db.prepare(
      `SELECT
        (SELECT COUNT(*) FROM orders) AS n,
        (SELECT COUNT(*) FROM orders WHERE deleted_at IS NULL) AS live,
        (SELECT MAX(updated_at) FROM orders) AS updated,
        (SELECT MAX(deleted_at) FROM orders) AS deleted,
        (SELECT COUNT(*) FROM order_files) AS files,
        (SELECT MAX(uploaded_at) FROM order_files) AS uploaded,
        (SELECT COUNT(*) FROM leads) AS leads,
        (SELECT MAX(updated_at) FROM leads) AS leads_updated,
        (SELECT COUNT(*) FROM mail_messages) AS mail,
        (SELECT COUNT(*) FROM mail_messages WHERE read_at IS NULL AND direction = 'in') AS mail_unread,
        (SELECT COUNT(*) FROM mail_campaigns) AS campaigns`,
    ),
    // A new order is announced once it is placed: paid, or placed without payment.
    db.prepare(
      `SELECT id, COALESCE(paid_at, created_at) AS created_at FROM orders
       WHERE deleted_at IS NULL AND status != 'unpaid' ORDER BY COALESCE(paid_at, created_at) DESC LIMIT 1`,
    ),
    db.prepare(
      `SELECT r.order_id, r.created_at FROM revisions r JOIN orders o ON o.id = r.order_id
       WHERE o.deleted_at IS NULL ORDER BY r.created_at DESC LIMIT 1`,
    ),
  ]);
  const s = (stats.results[0] ?? {}) as Record<string, unknown>;
  const o = order.results[0] as { id: string; created_at: string } | undefined;
  const r = revision.results[0] as { order_id: string; created_at: string } | undefined;
  return NextResponse.json(
    {
      stamp: [s.n, s.live, s.updated, s.deleted, s.files, s.uploaded, s.leads, s.leads_updated, s.mail, s.mail_unread, s.campaigns].join("|"),
      lastOrder: o ? { id: o.id, at: o.created_at } : null,
      lastRevision: r ? { orderId: r.order_id, at: r.created_at } : null,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
});
