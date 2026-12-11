import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { escape, layout, send } from "@/lib/email";
import { addActivity, getLead } from "@/lib/leads";

type Ctx = { params: Promise<{ id: string }> };

/** Replies to CRM emails go here (not to the no-reply sender). */
const REPLY_TO = () => process.env.CRM_REPLY_TO || "info@eduwrites.com";

/** Admin: email a lead from the CRM; it is logged on the lead's timeline. */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const { id } = await params;
  const lead = await getLead(id);
  if (!lead) return NextResponse.json({ message: "Lead not found" }, { status: 404 });
  if (!lead.email) return NextResponse.json({ message: "This lead has no email address." }, { status: 400 });
  const b = (await req.json().catch(() => ({}))) as { subject?: string; body?: string };
  const subject = String(b.subject ?? "").trim().slice(0, 200);
  const body = String(b.body ?? "").trim().slice(0, 10000);
  if (!subject || !body) return NextResponse.json({ message: "Write a subject and a message." }, { status: 400 });
  const html = layout(
    `<div style="white-space:pre-wrap;font-size:15px;line-height:1.6">${escape(body)}</div>`,
    "You received this email because you contacted EduWrites.",
  );
  await send(lead.email, subject, html, body, { replyTo: REPLY_TO() });
  return NextResponse.json(await addActivity(id, "email", `Email: ${subject}\n\n${body}`, admin.email));
});
