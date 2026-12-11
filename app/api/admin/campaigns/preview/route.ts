import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { audiencePreview, type Audience } from "@/lib/mail";
import { cleanAudience } from "@/lib/mailRoute";

/** How many people an audience reaches (unsubscribed left out). */
export const POST = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { audience?: Audience };
  return NextResponse.json(await audiencePreview(cleanAudience(b.audience)));
});
