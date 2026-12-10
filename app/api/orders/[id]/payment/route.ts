import { NextRequest, NextResponse } from "next/server";
import { forbidden, getUserFromToken, handle, requireAdmin, unauthorized } from "@/lib/auth";
import { apiText } from "@/lib/i18n/server";
import { getOrder, rejectReceipt, setPaymentChoice } from "@/lib/orders";
import { bankAccountFor, bankCurrencyFor, getBankSettings } from "@/lib/bankTransfer";
import { convert } from "@/lib/fx";
import { afterResponse } from "@/lib/db";
import { sendReceiptRejectedEmail } from "@/lib/orderEmails";
import { checkoutUrlFor, markPaidManually, refreshPayment } from "@/lib/payments";
import { stripeEnabled } from "@/lib/stripe";

type Ctx = { params: Promise<{ id: string }> };

/**
 * Student: how this order can be paid. Card (Stripe) if on, and the bank
 * account details for its currency, with the reference to use.
 */
export const GET = handle(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const m = apiText(req);
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  const order = await getOrder(id);
  if (!order || order.user?._id !== user.id || order.deletedAt) {
    return NextResponse.json({ message: m.orderNotFound }, { status: 404 });
  }
  const account = bankAccountFor(await getBankSettings(), order.currency);
  const amount = order.budget ?? 0;
  // A $ order is paid into the GBP account: show the amount in £ at today's rate.
  const sendCurrency = bankCurrencyFor(order.currency);
  const sendAmount = sendCurrency === order.currency ? amount : await convert(amount, order.currency, sendCurrency);
  return NextResponse.json({
    card: stripeEnabled(),
    bank: account
      ? {
          account,
          reference: `#${order._id.slice(-6).toUpperCase()}`,
          amount,
          currency: order.currency,
          // null: no exchange rate available; the student sends the equivalent.
          sendAmount,
          sendCurrency,
        }
      : null,
  });
});

/**
 * Payment of one order.
 * - { action: "checkout" }            student: a Stripe Checkout link to pay an unpaid order
 * - { action: "confirm", sessionId }  student: after returning from Stripe, record the payment
 * - { action: "mark-paid" }           admin: payment confirmed (bank transfer found, or taken another way)
 * - { action: "reject-receipt", reason } admin: the bank transfer wasn't found; the student is asked again
 */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as { action?: string; sessionId?: string };
  const m = apiText(req);

  if (body.action === "mark-paid") {
    if (!(await requireAdmin())) return forbidden();
    const order = await getOrder(id);
    if (!order || order.deletedAt) return NextResponse.json({ message: "Order not found" }, { status: 404 });
    const waiting = order.status === "unpaid" || (order.status === "pending" && order.paymentChoice === "bank_transfer");
    if (!waiting || order.payment) {
      return NextResponse.json({ message: "This order isn't waiting for payment." }, { status: 409 });
    }
    return NextResponse.json((await markPaidManually(order)) ?? (await getOrder(id)));
  }

  if (body.action === "reject-receipt") {
    if (!(await requireAdmin())) return forbidden();
    const reason = typeof (body as { reason?: unknown }).reason === "string" ? String((body as { reason: string }).reason).trim().slice(0, 1000) : "";
    const updated = await rejectReceipt(id);
    if (!updated) return NextResponse.json({ message: "There's no receipt waiting to be checked." }, { status: 409 });
    await afterResponse(sendReceiptRejectedEmail(updated, reason));
    return NextResponse.json(updated);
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
    await setPaymentChoice(id, "card");
    const url = await checkoutUrlFor(order, new URL(req.url).origin);
    // No link means it turned out to be paid already.
    if (!url) return NextResponse.json({ order: await getOrder(id) });
    return NextResponse.json({ url });
  }

  return NextResponse.json({ message: "Unknown action" }, { status: 400 });
});
