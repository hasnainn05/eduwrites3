import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { afterResponse } from "@/lib/db";
import { fill } from "@/lib/i18n/format";
import { apiText } from "@/lib/i18n/server";
import { MAX_RECEIPT_FILES } from "@/lib/bankTransfer";
import { sendNewOrderEmails } from "@/lib/orderEmails";
import { MAX_FILE_MB, checkUpload, getOrder, submitReceipt } from "@/lib/orders";

type Ctx = { params: Promise<{ id: string }> };

/**
 * The student paid by bank transfer and sends the receipt (multipart, up to
 * 5 "file" fields). The order moves to "pending" for the team to confirm the
 * payment; the confirmation email and the team alert go out now.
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
  if (order.status !== "unpaid") return NextResponse.json({ message: m.alreadyPaid, order }, { status: 409 });

  const form = await req.formData();
  const uploads = form.getAll("file").map(checkUpload).filter((f) => f !== null);
  if (uploads.some((f) => typeof f === "string")) {
    return NextResponse.json({ message: fill(m.fileTooBig, { n: MAX_FILE_MB }) }, { status: 400 });
  }
  if (uploads.length === 0) return NextResponse.json({ message: m.receiptNeeded }, { status: 400 });
  if (uploads.length > MAX_RECEIPT_FILES) return NextResponse.json({ message: m.tooManyFiles }, { status: 400 });

  const updated = await submitReceipt(id, uploads as File[]);
  if (!updated) return NextResponse.json({ message: m.alreadyPaid }, { status: 409 });
  await afterResponse(sendNewOrderEmails(updated));
  return NextResponse.json(updated);
});
