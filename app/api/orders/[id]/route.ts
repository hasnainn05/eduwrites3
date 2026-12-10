import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import {
  DELETE_AFTER_DAYS,
  ORDER_STATUSES,
  getOrder,
  hardDeleteOrder,
  restoreOrder,
  softDeleteOrder,
  updateOrder,
  type OrderStatus,
} from "@/lib/orders";
import { sendOrderCancelledEmail, sendOrderCompletedEmail } from "@/lib/orderEmails";
import { afterResponse } from "@/lib/db";
import { notifyOrder } from "@/lib/notifications";

type Ctx = { params: Promise<{ id: string }> };

/** Admin: one order with its customer and files. */
export const GET = handle(async (_req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const order = await getOrder((await params).id);
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  return NextResponse.json(order);
});

/** Admin: change the status and/or the assigned writer. */
export const PATCH = handle(async (req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const body = (await req.json().catch(() => ({}))) as { status?: string; assignedWriter?: unknown };
  const patch: { status?: OrderStatus; assignedWriter?: string } = {};
  if (body.status !== undefined) {
    if (!ORDER_STATUSES.includes(body.status as OrderStatus)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }
    patch.status = body.status as OrderStatus;
  }
  if (body.assignedWriter !== undefined) patch.assignedWriter = String(body.assignedWriter).slice(0, 120);
  if (Object.keys(patch).length === 0) return NextResponse.json({ message: "Nothing to update" }, { status: 400 });

  const id = (await params).id;
  const before = await getOrder(id);
  if (!before) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  // An unpaid order can only be cancelled here; it is marked paid through
  // /api/orders/<id>/payment, and nothing goes back to "unpaid".
  if (patch.status === "unpaid" || (before.status === "unpaid" && patch.status && patch.status !== "cancelled")) {
    return NextResponse.json({ message: "This order isn't paid yet. Mark it as paid first." }, { status: 400 });
  }
  // A cancelled order that was never paid can't be reopened (that would skip payment).
  if (before.status === "cancelled" && !before.payment && patch.status && patch.status !== "cancelled") {
    return NextResponse.json({ message: "This order was never paid, so it can't be reopened." }, { status: 400 });
  }
  // Paid by bank transfer: confirm the payment before starting work.
  if (before.paymentChoice === "bank_transfer" && !before.payment && patch.status && patch.status !== "cancelled" && patch.status !== before.status) {
    return NextResponse.json({ message: "Confirm the bank transfer payment before starting this order." }, { status: 400 });
  }
  // Delivering goes through POST /api/orders/<id>/deliveries (files + message).
  if (patch.status === "delivered" && before.status !== "delivered") {
    return NextResponse.json({ message: "Use “Deliver order now” with the finished files." }, { status: 400 });
  }
  const order = await updateOrder(id, patch);
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  // Tell the student when the status changes, by email and on the website.
  // (Delivered is sent by the deliveries route.)
  const changedTo = (s: string) => order.status === s && before.status !== s;
  if (changedTo("completed")) {
    await notifyOrder(order, "completed");
    await afterResponse(sendOrderCompletedEmail(order));
  }
  // An unpaid order cancelled: nothing was charged, so no email.
  if (changedTo("cancelled") && before.status !== "unpaid") {
    await notifyOrder(order, "cancelled");
    await afterResponse(sendOrderCancelledEmail(order));
  }
  return NextResponse.json(order);
});

/**
 * Super admin only.
 * - DELETE                 → move to "Deleted orders" (removed for good after DELETE_AFTER_DAYS)
 * - DELETE ?permanent=1    → delete now (only for an order already in "Deleted orders")
 */
export const DELETE = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can delete orders." }, { status: 403 });
  }
  const id = (await params).id;
  const order = await getOrder(id);
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });

  if (req.nextUrl.searchParams.get("permanent") === "1") {
    if (!order.deletedAt) {
      return NextResponse.json({ message: "Move the order to Deleted orders first." }, { status: 400 });
    }
    await hardDeleteOrder(id);
    return NextResponse.json({ ok: true, permanent: true });
  }
  await softDeleteOrder(id, admin.email);
  return NextResponse.json({ ok: true, days: DELETE_AFTER_DAYS, order: await getOrder(id) });
});

/** Super admin only: restore an order from "Deleted orders". */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can restore orders." }, { status: 403 });
  }
  const body = (await req.json().catch(() => ({}))) as { action?: string };
  if (body.action !== "restore") return NextResponse.json({ message: "Unknown action" }, { status: 400 });
  const id = (await params).id;
  if (!(await restoreOrder(id)))
    return NextResponse.json({ message: "Order not found in Deleted orders" }, { status: 404 });
  return NextResponse.json(await getOrder(id));
});
