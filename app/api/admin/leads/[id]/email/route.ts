import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getLead } from "@/lib/leads";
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
  return NextResponse.json(await getLead(id));
});
