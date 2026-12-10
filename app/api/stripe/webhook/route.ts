import { NextResponse } from "next/server";
import { confirmSession } from "@/lib/payments";
import { verifyWebhook } from "@/lib/stripe";

/**
 * Stripe tells us here when a Checkout payment completes, even if the
 * student closed the tab before coming back. Only signed requests count.
 * Events to send (Stripe Dashboard → Developers → Webhooks):
 * checkout.session.completed and checkout.session.async_payment_succeeded.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ message: "Webhook not configured" }, { status: 503 });
  const payload = await req.text();
  const event = await verifyWebhook(payload, req.headers.get("stripe-signature"), secret);
  if (!event) return NextResponse.json({ message: "Invalid signature" }, { status: 400 });

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      await confirmSession(event.data.object);
    }
  } catch (err) {
    console.error("Stripe webhook failed:", err instanceof Error ? err.message : err);
    // Stripe retries on a 5xx, which is what we want if the database hiccups.
    return NextResponse.json({ message: "Temporary error" }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}
