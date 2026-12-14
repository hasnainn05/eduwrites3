// Order payments with Stripe Checkout. One place for: opening checkout,
// confirming a payment (from the student's return, the webhook, or the team
// marking it paid), and what happens once an order is paid.
import { afterResponse } from "@/lib/db";
import { reportPurchase } from "@/lib/metaCapi";
import { localePath, isLocale } from "@/lib/i18n/config";
import { sendNewOrderEmails, sendPaymentConfirmedEmail } from "@/lib/orderEmails";
import { getCheckoutInfo, getOrder, markOrderPaid, setCheckoutSession, type OrderOut } from "@/lib/orders";
import { asCurrency } from "@/lib/currency";
import { createCheckoutSession, getCheckoutSession, toCents, type CheckoutSession } from "@/lib/stripe";

const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;

/**
 * A Stripe Checkout page for an unpaid order. Reuses the last session while
 * it is still open; otherwise makes a new one. `origin` is the site's
 * address as the student sees it, for the return links.
 */
export async function checkoutUrlFor(order: OrderOut, origin: string, fresh = false) {
  // A brand-new order has no earlier session to look up.
  const info = fresh ? null : await getCheckoutInfo(order._id);
  if (info?.stripe_session_id) {
    const last = await getCheckoutSession(info.stripe_session_id).catch(() => null);
    if (last?.status === "open" && last.url) return last.url;
    // Paid already (e.g. the webhook hasn't arrived yet): record it instead.
    if (last && (await confirmSession(last))) return null;
  }
  const lang = isLocale(order.locale) ? order.locale : "en";
  const profile = `${origin}${localePath(lang, "/profile")}`;
  const session = await createCheckoutSession({
    orderId: order._id,
    orderNo: orderNo(order._id),
    title: [order.paperType, order.subject].filter(Boolean).join(" · ") || "Academic writing",
    amount: order.budget ?? 0,
    currency: asCurrency(order.currency),
    email: order.user?.email || order.email,
    locale: lang,
    successUrl: `${profile}?payment=success&order=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${profile}?payment=cancelled&order=${order._id}`,
    attempt: String(info?.checkout_attempt ?? 0),
  });
  // Saved after the reply so the student goes to Stripe sooner (the webhook
  // and the return page find the order by its id, not this session id).
  await afterResponse(setCheckoutSession(order._id, session.id));
  return session.url;
}

/** Things that happen once, when an order becomes paid. */
async function onPaid(order: OrderOut, before?: OrderOut) {
  // Ads: report the purchase to Meta (only for orders placed with cookie consent).
  await afterResponse(reportPurchase(order));
  // A bank transfer already placed the order (emails went out with the
  // receipt): just tell the student the payment is confirmed.
  if (before?.status === "pending" && before.paymentChoice === "bank_transfer") {
    await afterResponse(sendPaymentConfirmedEmail(order));
    return;
  }
  // Confirmation to the student and an alert to the team, after the reply.
  await afterResponse(sendNewOrderEmails(order));
}

/**
 * Record a completed Checkout session as the payment of its order. Checks
 * the session is paid, belongs to an order, and charged that order's price
 * and currency. Returns the order when it is (now or already) paid.
 */
export async function confirmSession(session: CheckoutSession): Promise<OrderOut | null> {
  const orderId = session.client_reference_id || session.metadata?.order_id;
  if (!orderId || session.payment_status !== "paid") return null;
  const order = await getOrder(orderId);
  if (!order) return null;
  if (order.payment) return order; // already recorded
  const expected = toCents(order.budget ?? 0);
  const currency = (session.currency || "").toUpperCase();
  if (session.amount_total !== expected || currency !== asCurrency(order.currency)) {
    console.error(`Stripe payment for order ${orderId} doesn't match: ${session.amount_total} ${currency}, expected ${expected}`);
    return null;
  }
  const paid = await markOrderPaid(orderId, {
    amount: (session.amount_total ?? 0) / 100,
    currency,
    method: "stripe",
    sessionId: session.id,
    paymentIntent: session.payment_intent ?? undefined,
  });
  if (paid) await onPaid(paid);
  return paid ?? (await getOrder(orderId));
}

/**
 * The team records a payment: a bank transfer they found in their account
 * (after the student's receipt), or a payment taken another way.
 */
export async function markPaidManually(order: OrderOut) {
  const paid = await markOrderPaid(order._id, {
    amount: order.budget ?? 0,
    currency: order.currency,
    method: order.paymentChoice === "bank_transfer" ? "bank_transfer" : "manual",
  });
  if (paid) await onPaid(paid, order);
  return paid;
}

/** Ask Stripe about an order's last Checkout session and record it if paid. */
export async function refreshPayment(order: OrderOut, sessionId?: string) {
  if (order.status !== "unpaid") return order;
  const id = sessionId || (await getCheckoutInfo(order._id))?.stripe_session_id;
  if (!id) return order;
  const session = await getCheckoutSession(id).catch(() => null);
  if (!session || (session.client_reference_id || session.metadata?.order_id) !== order._id) return order;
  return (await confirmSession(session)) ?? order;
}
