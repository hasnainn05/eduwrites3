import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";

export const dynamic = "force-dynamic";

type State = { lastCheck?: string; lastOk?: string; error?: string | null; user?: string };

/**
 * Admin inbox: when the Hostinger mailbox was last checked (by the GitHub job,
 * scripts/mail-sync.mjs, through /api/mail/mailbox-sync) and any problem.
 */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  const db = await getDB();
  const row = await db.prepare(`SELECT value FROM settings WHERE key = 'imap_state'`).first<{ value: string }>();
  let s: State = {};
  try {
    s = row ? (JSON.parse(row.value) as State) : {};
  } catch {
    /* empty */
  }
  return NextResponse.json({
    configured: Boolean(process.env.MAIL_SYNC_SECRET),
    user: s.user || "info@eduwrites.com",
    lastCheck: s.lastCheck ?? null,
    lastOk: s.lastOk ?? null,
    error: s.error ?? null,
  });
});
