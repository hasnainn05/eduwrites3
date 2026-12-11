import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";
import { sendCampaignBatch } from "@/lib/mail";
import { mailError } from "@/lib/mailRoute";

type Ctx = { params: Promise<{ id: string }> };

/** Send the campaign's next batch (up to 50 emails). The page calls this until done. */
export const POST = handle(async (_req: Request, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const { id } = await params;
  // A paused campaign (e.g. after the daily limit) continues from where it stopped.
  await (await getDB()).prepare(`UPDATE mail_campaigns SET status = 'sending' WHERE id = ? AND status = 'paused'`).bind(id).run();
  try {
    return NextResponse.json(await sendCampaignBatch(id));
  } catch (err) {
    return mailError(err);
  }
});
