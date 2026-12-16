import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getLead } from "@/lib/leads";
import { getDB, newId, nowIso } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { mailError } from "@/lib/mailRoute";

type Ctx = { params: Promise<{ id: string }> };

/**
 * Admin: email a lead from the CRM. It's sent from info@ (replies come back
 * to Admin → Inbox), kept in the inbox and logged on the lead's timeline.
 */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const { id } = await params;
  const lead = await getLead(id);
  if (!lead) return NextResponse.json({ message: "Lead not found" }, { status: 404 });
  if (!lead.email) return NextResponse.json({ message: "This lead has no email address." }, { status: 400 });
  const b = (await req.json().catch(() => ({}))) as { subject?: string; body?: string };
  try {
    await sendMail({
      to: lead.email,
      name: lead.name ?? undefined,
      subject: String(b.subject ?? ""),
      body: String(b.body ?? ""),
      by: admin.email ?? "",
    });
  } catch (err) {
    return mailError(err);
  }
  // No reply yet: remind the team in 24 hours, unless a follow-up is already
  // planned or the lead is closed.
  const open = !["ordered", "not_interested"].includes(lead.status);
  if (open && (!lead.followUpAt || Date.parse(lead.followUpAt) <= Date.now())) {
    const db = await getDB();
    const now = nowIso();
    await db.batch([
      db.prepare(`UPDATE leads SET follow_up_at = ?, updated_at = ? WHERE id = ?`).bind(new Date(Date.now() + 86_400_000).toISOString(), now, id),
      db
        .prepare(`INSERT INTO lead_activities (id, lead_id, type, text, by_email, created_at) VALUES (?, ?, 'follow_up', ?, ?, ?)`)
        .bind(newId(), id, "Automatic follow-up in 24 hours", admin.email ?? null, now),
    ]);
  }
  return NextResponse.json(await getLead(id));
});
