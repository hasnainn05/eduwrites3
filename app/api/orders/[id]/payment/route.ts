import { NextRequest, NextResponse } from "next/server";
import { forbidden, getUserFromToken, handle, requireAdmin, unauthorized } from "@/lib/auth";
import { apiText } from "@/lib/i18n/server";
import { getOrder } from "@/lib/orders";
import { checkoutUrlFor, markPaidManually, refreshPayment } from "@/lib/payments";
import { stripeEnabled } from "@/lib/stripe";

type Ctx = { params: Promise<{ id: string }> };

/**
 * Payment of one order.
 * - { action: "checkout" }            student: a Stripe Checkout link to pay an unpaid order
 * - { action: "confirm", sessionId }  student: after returning from Stripe, record the payment
 * - { action: "mark-paid" }           admin: the payment was taken another way
 */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as { action?: string; sessionId?: string };
  const m = apiText(req);

  if (body.action === "mark-paid") {
    if (!(await requireAdmin())) return forbidden();
    const order = await getOrder(id);
    if (!order || order.deletedAt) return NextResponse.json({ message: "Order not found" }, { status: 404 });
    if (order.status !== "unpaid") return NextResponse.json({ message: "This order isn't waiting for payment." }, { status: 409 });
    return NextResponse.json((await markPaidManually(order)) ?? (await getOrder(id)));
  }

  const user = await getUserFromToken();
  if (!user) return unauthorized();
  const order = await getOrder(id);
  if (!order || order.user?._id !== user.id || order.deletedAt) {
    return NextResponse.json({ message: m.orderNotFound }, { status: 404 });
  }

  if (body.action === "confirm") {
    if (!stripeEnabled()) return NextResponse.json(order);
    const sessionId = typeof body.sessionId === "string" ? body.sessionId.slice(0, 200) : undefined;
    return NextResponse.json(await refreshPayment(order, sessionId));
  }

  if (body.action === "checkout") {
    if (!stripeEnabled()) return NextResponse.json({ message: m.paymentUnavailable }, { status: 503 });
    if (order.status !== "unpaid") return NextResponse.json({ message: m.alreadyPaid, order }, { status: 409 });
    const url = await checkoutUrlFor(order, new URL(req.url).origin);
    // No link means it turned out to be paid already.
    if (!url) return NextResponse.json({ order: await getOrder(id) });
    return NextResponse.json({ url });
  }

  return NextResponse.json({ message: "Unknown action" }, { status: 400 });
});
