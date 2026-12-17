import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Admin sidebar badges: orders per status (deleted orders not counted). */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  const db = await getDB();
  const [{ results }, leads, mail, reviews] = await Promise.all([
    db
      .prepare(`SELECT status, COUNT(*) AS n FROM orders WHERE deleted_at IS NULL GROUP BY status`)
      .all<{ status: string; n: number }>(),
    // CRM badges: new leads, and follow-ups due by the end of today.
    db
      .prepare(
        `SELECT SUM(status = 'new') AS fresh,
                SUM(follow_up_at IS NOT NULL AND follow_up_at <= ? AND status NOT IN ('ordered', 'not_interested')) AS due
         FROM leads`,
      )
      .bind(new Date(new Date().setUTCHours(23, 59, 59, 999)).toISOString())
      .first<{ fresh: number | null; due: number | null }>()
      .catch(() => null),
    // Inbox: conversations with unread emails.
    db
      .prepare(
        `SELECT COUNT(DISTINCT contact_email) AS n FROM mail_messages
          WHERE direction = 'in' AND read_at IS NULL AND contact_email NOT IN (SELECT email FROM mail_junk)`,
      )
      .first<{ n: number }>()
      .catch(() => null),
    // Reviews the team hasn't looked at yet.
    db
      .prepare(`SELECT COUNT(*) AS n FROM reviews WHERE seen_at IS NULL`)
      .first<{ n: number }>()
      .catch(() => null),
  ]);
  const by = Object.fromEntries(results.map((r) => [r.status, r.n])) as Record<string, number>;
  const counts = {
    active: by["in-progress"] ?? 0,
    // Pending = not started yet: waiting for payment, or a bank transfer to confirm.
    pending: (by.pending ?? 0) + (by.unpaid ?? 0),
    unpaid: by.unpaid ?? 0,
    revision: by.revision ?? 0,
    delivered: by.delivered ?? 0,
    completed: by.completed ?? 0,
    cancelled: by.cancelled ?? 0,
    all: results.reduce((s, r) => s + r.n, 0),
    newLeads: leads?.fresh ?? 0,
    followUpsDue: leads?.due ?? 0,
    unreadMail: mail?.n ?? 0,
    newReviews: reviews?.n ?? 0,
  };
  return NextResponse.json(counts);
});
