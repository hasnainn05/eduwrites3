// Stripe payments: Checkout Sessions and webhook signatures, over Stripe's
// REST API with fetch (no SDK, so it runs on Cloudflare Workers as is).
//
// Secrets (Cloudflare dashboard → Settings → Variables and Secrets):
//   STRIPE_SECRET_KEY      sk_test_… or sk_live_…  (no key = payments off;
//                          orders are placed without payment, as before)
//   STRIPE_WEBHOOK_SECRET  whsec_… from the webhook endpoint for
//                          https://eduwrites.com/api/stripe/webhook
// STRIPE_API_BASE can point local tests at a relay; it defaults to Stripe.

const API = () => (process.env.STRIPE_API_BASE || "https://api.stripe.com").replace(/\/$/, "");

/** Payments are on once a secret key is set. */
export const stripeEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY);

/** Stripe's form encoding, with nested keys (line_items[0][price_data][currency]). */
function encode(data: Record<string, unknown>, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) v.forEach((item, i) => (typeof item === "object" ? encode(item as Record<string, unknown>, `${key}[${i}]`, out) : out.append(`${key}[${i}]`, String(item))));
    else if (typeof v === "object") encode(v as Record<string, unknown>, key, out);
    else out.append(key, String(v));
  }
  return out;
}

async function call<T>(method: "GET" | "POST", path: string, data?: Record<string, unknown>, idempotencyKey?: string): Promise<T> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe is not configured");
  const body = data ? encode(data).toString() : undefined;
  const res = await fetch(`${API()}${path}${method === "GET" && body ? `?${body}` : ""}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Stripe-Version": "2024-06-20",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: method === "POST" ? body : undefined,
  });
  const json = (await res.json().catch(() => ({}))) as T & { error?: { message?: string } };
  if (!res.ok) throw new Error(`Stripe: ${json.error?.message || res.statusText}`);
  return json;
}

export type CheckoutSession = {
  id: string;
  url: string | null;
  status: "open" | "complete" | "expired";
  payment_status: "paid" | "unpaid" | "no_payment_required";
  amount_total: number | null;
  currency: string | null;
  payment_intent: string | null;
  client_reference_id: string | null;
  metadata?: Record<string, string>;
};

/** Stripe Checkout's page language for the site's languages. */
const CHECKOUT_LOCALE: Record<string, string> = { en: "en", fr: "fr", de: "de", es: "es", it: "it", pt: "pt-BR", nl: "nl", zh: "zh", ru: "ru", tr: "tr", pl: "pl", id: "id", sv: "sv" };

/** Amount in the smallest unit (cents). Prices are rounded to cents already. */
export const toCents = (amount: number) => Math.round(amount * 100);

export function createCheckoutSession(o: {
  orderId: string;
  orderNo: string;
  title: string;
  amount: number;
  currency: "USD" | "EUR" | "GBP";
  email?: string;
  locale: string;
  successUrl: string;
  cancelUrl: string;
  /** Changes for each new session of the same order, so a retry reuses one session. */
  attempt: string;
}) {
  return call<CheckoutSession>(
    "POST",
    "/v1/checkout/sessions",
    {
      mode: "payment",
      client_reference_id: o.orderId,
      customer_email: o.email,
      locale: CHECKOUT_LOCALE[o.locale] ?? "auto",
      success_url: o.successUrl,
      cancel_url: o.cancelUrl,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: o.currency.toLowerCase(),
            unit_amount: toCents(o.amount),
            product_data: { name: `EduWrites order ${o.orderNo}`, description: o.title.slice(0, 250) },
          },
        },
      ],
      metadata: { order_id: o.orderId },
      // receipt_email: Stripe emails the client a payment receipt (in live mode).
      payment_intent_data: {
        metadata: { order_id: o.orderId },
        description: `EduWrites order ${o.orderNo}`,
        receipt_email: o.email,
      },
    },
    `checkout-${o.orderId}-${o.attempt}`,
  );
}

export const getCheckoutSession = (id: string) => call<CheckoutSession>("GET", `/v1/checkout/sessions/${encodeURIComponent(id)}`);

export const expireCheckoutSession = (id: string) =>
  call<CheckoutSession>("POST", `/v1/checkout/sessions/${encodeURIComponent(id)}/expire`).catch(() => null);

/**
 * Check a webhook's Stripe-Signature header (HMAC-SHA256 of "t.payload")
 * and its age (5 minutes), as Stripe documents. Returns the parsed event or null.
 */
export async function verifyWebhook(payload: string, header: string | null, secret: string, toleranceSec = 300) {
  if (!header) return null;
  const parts = header.split(",").map((p) => p.trim().split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!t || sigs.length === 0) return null;
  if (Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return null;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${t}.${payload}`)));
  const expected = [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
  // Constant-time comparison.
  const ok = sigs.some((s) => {
    if (s.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < s.length; i++) diff |= s.charCodeAt(i) ^ expected.charCodeAt(i);
    return diff === 0;
  });
  if (!ok) return null;
  try {
    return JSON.parse(payload) as { id: string; type: string; data: { object: CheckoutSession } };
  } catch {
    return null;
  }
}
