import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { isEmail, normEmail, sendCampaignTest } from "@/lib/mail";
import { mailError } from "@/lib/mailRoute";

/** Send a test copy of a campaign (to the admin, by default). */
export const POST = handle(async (req: NextRequest) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { subject?: string; body?: string; language?: string; to?: string };
  const to = normEmail(b.to || admin.email);
  if (!isEmail(to)) return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  if (!String(b.subject ?? "").trim() || !String(b.body ?? "").trim())
    return NextResponse.json({ message: "Write a subject and a message." }, { status: 400 });
  try {
    await sendCampaignTest(
      { subject: String(b.subject), body: String(b.body), language: String(b.language ?? "en") },
      to,
      admin.name ?? "",
    );
    return NextResponse.json({ ok: true, to });
  } catch (err) {
    return mailError(err);
  }
});
