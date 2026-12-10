import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { afterResponse } from "@/lib/db";
import { fill } from "@/lib/i18n/format";
import { apiText } from "@/lib/i18n/server";
import { sendRevisionRequestEmail } from "@/lib/orderEmails";
import {
  MAX_FILE_MB,
  MAX_REVISION_FILES,
  REVISION_MESSAGE_MAX,
  REVISION_MESSAGE_MIN,
  checkUpload,
  getOrder,
  requestRevision,
} from "@/lib/orders";

type Ctx = { params: Promise<{ id: string }> };

/**
 * The student asks for a revision of a delivered order (multipart: "message"
 * and up to 10 "file" fields). Only the order's own student, and only while
 * the order is "delivered".
 */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  const m = apiText(req);
  const { id } = await params;
  const order = await getOrder(id);
  if (!order || order.user?._id !== user.id || order.deletedAt) {
    return NextResponse.json({ message: m.orderNotFound }, { status: 404 });
  }
  if (order.status !== "delivered") return NextResponse.json({ message: m.revisionClosed }, { status: 409 });

  const form = await req.formData();
  const message = String(form.get("message") ?? "").trim();
  if (message.length < REVISION_MESSAGE_MIN || message.length > REVISION_MESSAGE_MAX) {
    return NextResponse.json({ message: m.revisionMessage }, { status: 400 });
  }
  const uploads = form.getAll("file").map(checkUpload).filter((f) => f !== null);
  if (uploads.some((f) => typeof f === "string")) {
    return NextResponse.json({ message: fill(m.fileTooBig, { n: MAX_FILE_MB }) }, { status: 400 });
  }
  if (uploads.length > MAX_REVISION_FILES) return NextResponse.json({ message: m.tooManyFiles }, { status: 400 });

  const updated = await requestRevision(id, message, uploads as File[]);
  if (!updated) return NextResponse.json({ message: m.revisionClosed }, { status: 409 });
  await afterResponse(sendRevisionRequestEmail(updated));
  return NextResponse.json(updated);
});
