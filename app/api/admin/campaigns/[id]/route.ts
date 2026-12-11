import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { campaignRecipients, getCampaign } from "@/lib/mail";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export const GET = handle(async (_req: Request, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const { id } = await params;
  const campaign = await getCampaign(id);
  if (!campaign) return NextResponse.json({ message: "Campaign not found" }, { status: 404 });
  return NextResponse.json({ campaign, recipients: await campaignRecipients(id) });
});
