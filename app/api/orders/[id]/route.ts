import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { ORDER_STATUSES, getOrder, updateOrder, type OrderStatus } from "@/lib/orders";
import { sendOrderCompletedEmail } from "@/lib/orderEmails";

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
  const order = await updateOrder(id, patch);
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  // Email the student once, when the order first becomes completed.
  if (order.status === "completed" && before.status !== "completed") await sendOrderCompletedEmail(order);
  return NextResponse.json(order);
});
