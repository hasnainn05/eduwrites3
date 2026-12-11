import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { isEmail, normEmail, resubscribe, unsubscribe } from "@/lib/mail";

/** Admin: take someone off (or back on) campaign emails. */
export const POST = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { email?: string; unsubscribed?: boolean };
  const email = normEmail(b.email);
  if (!isEmail(email)) return NextResponse.json({ message: "Invalid email" }, { status: 400 });
  if (b.unsubscribed === false) await resubscribe(email);
  else await unsubscribe(email);
  return NextResponse.json({ ok: true });
});
