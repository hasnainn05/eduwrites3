import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Admin sidebar badges: orders per status (deleted orders not counted). */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  const db = await getDB();
  const [{ results }, leads] = await Promise.all([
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
  };
  return NextResponse.json(counts);
});
