import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { createCampaign, listCampaigns, type Audience } from "@/lib/mail";
import { cleanAudience, mailError } from "@/lib/mailRoute";

export const dynamic = "force-dynamic";

export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json({ campaigns: await listCampaigns() });
});

/** Create a campaign (recipients are fixed now); then call /send until done. */
export const POST = handle(async (req: NextRequest) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { subject?: string; body?: string; language?: string; audience?: Audience };
  try {
    const id = await createCampaign({
      subject: String(b.subject ?? ""),
      body: String(b.body ?? ""),
      language: String(b.language ?? "en"),
      audience: cleanAudience(b.audience),
      by: admin.email ?? "",
    });
    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    return mailError(err);
  }
});
