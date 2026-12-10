import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { afterResponse } from "@/lib/db";
import { notifyOrder } from "@/lib/notifications";
import { sendOrderDeliveredEmail } from "@/lib/orderEmails";
import {
  DELIVERABLE_FROM,
  DELIVERY_MESSAGE_MAX,
  MAX_DELIVERY_FILES,
  MAX_FILE_MB,
  checkUpload,
  deliverOrder,
  getOrder,
} from "@/lib/orders";

type Ctx = { params: Promise<{ id: string }> };

/**
 * Admin delivers an order in one step (multipart: "message" and up to 10
 * "file" fields): the files and message are saved together, the order moves
 * to "delivered", and the student gets a notification and an email.
 * At least one file is needed, unless the order already has delivered files.
 */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const { id } = await params;
  const order = await getOrder(id);
  if (!order || order.deletedAt) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  if (!DELIVERABLE_FROM.includes(order.status)) {
    return NextResponse.json({ message: `A ${order.status} order can't be delivered. Reopen it first.` }, { status: 409 });
  }

  const form = await req.formData();
  const message = String(form.get("message") ?? "").replace(/\r\n?/g, "\n").trim();
  if (message.length > DELIVERY_MESSAGE_MAX) {
    return NextResponse.json({ message: `The message can be at most ${DELIVERY_MESSAGE_MAX} characters.` }, { status: 400 });
  }
  const uploads = form.getAll("file").map(checkUpload).filter((f) => f !== null);
  if (uploads.some((f) => typeof f === "string")) {
    return NextResponse.json({ message: `Files must be ${MAX_FILE_MB} MB or smaller.` }, { status: 400 });
  }
  if (uploads.length > MAX_DELIVERY_FILES) {
    return NextResponse.json({ message: `Send at most ${MAX_DELIVERY_FILES} files at once.` }, { status: 400 });
  }
  if (uploads.length === 0 && (!message || order.deliverables.length === 0)) {
    return NextResponse.json({ message: "Choose at least one file to deliver." }, { status: 400 });
  }

  const updated = await deliverOrder(id, message, uploads as File[]);
  if (!updated) return NextResponse.json({ message: "This order can't be delivered right now. Refresh the page." }, { status: 409 });
  await notifyOrder(updated, "delivered");
  await afterResponse(sendOrderDeliveredEmail(updated));
  return NextResponse.json(updated);
});
