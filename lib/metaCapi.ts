// Meta Conversions API: tells Meta about a paid order from the server, so
// purchases are counted even when the browser blocks the pixel, and bank
// transfers confirmed later by the team are counted too. Only for orders
// placed with cookie consent (ad_tracking saved), and only with the
// META_CAPI_TOKEN secret set. The browser sends the same event id, so Meta
// counts each purchase once.
import { getDB } from "@/lib/db";
import { META_PIXEL_ID } from "@/lib/metaPixel";
import type { OrderOut } from "@/lib/orders";

type AdTracking = { fbp?: string; fbc?: string; ua?: string; ip?: string; url?: string };

const clean = (v: FormDataEntryValue | null, max = 300) =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;

/** Save the order's ad cookies when the student accepted cookies. */
export async function saveAdTracking(orderId: string, fd: FormData, req: Request) {
  if (fd.get("adConsent") !== "1") return;
  const data: AdTracking = {
    fbp: clean(fd.get("fbp")),
    fbc: clean(fd.get("fbc")),
    ua: clean(req.headers.get("user-agent"), 500),
    ip: clean(req.headers.get("cf-connecting-ip"), 64),
    url: clean(req.headers.get("referer"), 500),
  };
  const db = await getDB();
  await db.prepare(`UPDATE orders SET ad_tracking = ? WHERE id = ?`).bind(JSON.stringify(data), orderId).run();
}

async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s.trim().toLowerCase()));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Report a paid order as a Purchase. Never throws (a failure is logged). */
export async function reportPurchase(order: OrderOut) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return;
  try {
    const db = await getDB();
    const row = await db.prepare(`SELECT ad_tracking FROM orders WHERE id = ?`).bind(order._id).first<{ ad_tracking: string | null }>();
    if (!row?.ad_tracking) return; // no consent
    const t = JSON.parse(row.ad_tracking) as AdTracking;
    const email = order.user?.email || order.email;
    const event = {
      event_name: "Purchase",
      event_time: Math.floor(Date.now() / 1000),
      event_id: `purchase-${order._id}`,
      action_source: "website",
      event_source_url: t.url || process.env.APP_URL || "https://eduwrites.com",
      user_data: {
        ...(email ? { em: [await sha256(email)] } : {}),
        ...(t.fbp ? { fbp: t.fbp } : {}),
        ...(t.fbc ? { fbc: t.fbc } : {}),
        ...(t.ua ? { client_user_agent: t.ua } : {}),
        ...(t.ip ? { client_ip_address: t.ip } : {}),
      },
      custom_data: { value: order.payment?.amount ?? order.budget ?? 0, currency: order.payment?.currency || order.currency || "USD", order_id: order._id },
    };
    const body: Record<string, unknown> = { data: [event] };
    if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;
    const res = await fetch(`https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) console.error(`Meta purchase event for order ${order._id} failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
  } catch (err) {
    console.error(`Meta purchase event for order ${order._id} failed`, err);
  }
}
