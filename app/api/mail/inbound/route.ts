import { NextRequest, NextResponse } from "next/server";
import { handle } from "@/lib/auth";
import { receiveEmail, verifyWebhook } from "@/lib/mail";

/**
 * Resend webhook (event "email.received"): an email arrived at the receiving
 * address that info@eduwrites.com forwards to. Signed with RESEND_WEBHOOK_SECRET.
 */
export const POST = handle(async (req: NextRequest) => {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ message: "Not configured" }, { status: 503 });
  const body = await req.text();
  if (!(await verifyWebhook(body, req.headers, secret)))
    return NextResponse.json({ message: "Bad signature" }, { status: 400 });
  const event = JSON.parse(body) as { type?: string; data?: { email_id?: string } };
  if (event.type !== "email.received" || !event.data?.email_id) return NextResponse.json({ ok: true, ignored: true });
  // An error here returns 500, so Resend tries again later.
  const result = await receiveEmail(event.data.email_id);
  return NextResponse.json({ ok: true, result });
});
