// Emails about orders: confirmation to the student, an alert to the team,
// and "your order is complete" when the admin marks it completed.
// Sending never blocks or breaks the order itself; failures are only logged.
import { getDB } from "@/lib/db";
import { escape, layout, send } from "@/lib/email";
import { LEVELS, formatMoney } from "@/lib/orderPricing";
import type { OrderOut } from "@/lib/orders";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const SITE = () => (process.env.APP_URL || "https://eduwrites.com").replace(/\/$/, "");
const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;
const levelLabel = (v?: string) => LEVELS.find((l) => l.value === v)?.label ?? v ?? "";
const when = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      }) + " (UTC)"
    : "";

const button = (href: string, label: string) =>
  `<p style="margin:28px 0"><a href="${escape(href)}" style="background:#ff6d1b;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:6px;display:inline-block">${escape(label)}</a></p>`;

function detailRows(o: OrderOut) {
  const rows: [string, string][] = [
    ["Order", orderNo(o._id)],
    ["Service", o.orderType === "editing" ? "Editing & Proofreading" : "Writing"],
    ["Paper", o.paperType ?? o.service ?? ""],
    ["Subject", o.subject ?? ""],
    ["Level", levelLabel(o.academicLevel)],
    ["Length", o.wordCount ? `${o.wordCount.toLocaleString("en-US")} words` : ""],
    ["Deadline", when(o.deadline)],
    ["Price", o.budget !== undefined ? formatMoney(o.budget, o.currency) : ""],
  ];
  const html = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#64748b;white-space:nowrap">${k}</td><td style="padding:6px 0;font-weight:bold">${escape(v)}</td></tr>`,
    )
    .join("");
  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return {
    html: `<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;margin:16px 0">${html}</table>`,
    text,
  };
}

/** Everyone who should hear about new orders: all admins, plus ORDER_NOTIFY_EMAIL if set. */
async function teamEmails(): Promise<string[]> {
  const db = await getDB();
  const { results } = await db
    .prepare(`SELECT email FROM users WHERE role IN ('admin', 'super_admin')`)
    .all<{ email: string }>();
  const list = results.map((r) => r.email);
  const extra = process.env.ORDER_NOTIFY_EMAIL;
  if (extra)
    list.push(
      ...extra
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean),
    );
  return [...new Set(list.map((e) => e.toLowerCase()))];
}

async function safely(label: string, job: () => Promise<void>) {
  try {
    await job();
  } catch (err) {
    console.error(`Order email failed (${label}):`, err instanceof Error ? err.message : err);
  }
}

/** After an order is placed: confirmation to the student and an alert to the team. */
export async function sendNewOrderEmails(o: OrderOut) {
  const d = detailRows(o);
  const name = o.user?.name || o.fullName || "there";
  const studentTo = o.user?.email || o.email;
  const files = o.attachments?.length ?? 0;

  await Promise.all([
    studentTo &&
      safely("student confirmation", () =>
        send(
          studentTo,
          `We've received your order ${orderNo(o._id)}`,
          layout(`<p>Hi ${escape(name)},</p>
<p>Thank you for your order. We've received it and our team is on it. You'll get another email when it's complete.</p>
${d.html}
${button(`${SITE()}/profile`, "View your order")}
<p style="color:#64748b">Questions? Reply on WhatsApp at ${WHATSAPP_DISPLAY}.</p>`),
          `Hi ${name},\n\nThank you for your order. We've received it and our team is on it.\n\n${d.text}\n\nView your order: ${SITE()}/profile`,
        ),
      ),
    safely("team alert", async () => {
      const to = await teamEmails();
      if (to.length === 0) return;
      await send(
        to,
        `New order ${orderNo(o._id)} – ${o.budget !== undefined ? formatMoney(o.budget, o.currency) : ""}`,
        layout(`<p><strong>A new order was placed.</strong></p>
<p>Student: ${escape(name)}${studentTo ? ` (${escape(studentTo)})` : ""}${o.whatsapp ? `<br>WhatsApp: ${escape(o.whatsapp)}` : ""}</p>
${d.html}
<p>Files attached by the student: <strong>${files}</strong></p>
${button(`${SITE()}/admin/orders/${o._id}`, "Open in admin")}`),
        `New order ${orderNo(o._id)}\nStudent: ${name} ${studentTo ?? ""}\n\n${d.text}\n\nFiles attached: ${files}\n\nOpen in admin: ${SITE()}/admin/orders/${o._id}`,
      );
    }),
  ]);
}

/** When the team marks an order completed: tell the student their files are ready. */
export async function sendOrderCompletedEmail(o: OrderOut) {
  const to = o.user?.email || o.email;
  if (!to) return;
  const name = o.user?.name || o.fullName || "there";
  const files = o.deliverables ?? [];
  const list = files.length
    ? `<ul style="padding-left:18px">${files.map((f) => `<li>${escape(f.filename)}</li>`).join("")}</ul>`
    : "";
  await safely("order completed", () =>
    send(
      to,
      `Your order ${orderNo(o._id)} is complete`,
      layout(`<p>Hi ${escape(name)},</p>
<p>Good news: your order <strong>${orderNo(o._id)}</strong> is complete.${files.length ? " Your files are ready to download:" : ""}</p>
${list}
${button(`${SITE()}/profile`, "Download your files")}
<p style="color:#64748b">Need changes? Free revisions are included. Message us on WhatsApp at ${WHATSAPP_DISPLAY}.</p>`),
      `Hi ${name},\n\nYour order ${orderNo(o._id)} is complete.${files.length ? `\nFiles: ${files.map((f) => f.filename).join(", ")}` : ""}\n\nDownload your files: ${SITE()}/profile`,
    ),
  );
}

/** When the team cancels an order: let the student know. */
export async function sendOrderCancelledEmail(o: OrderOut) {
  const to = o.user?.email || o.email;
  if (!to) return;
  const name = o.user?.name || o.fullName || "there";
  const d = detailRows(o);
  await safely("order cancelled", () =>
    send(
      to,
      `Your order ${orderNo(o._id)} has been cancelled`,
      layout(`<p>Hi ${escape(name)},</p>
<p>Your order <strong>${orderNo(o._id)}</strong> has been cancelled.</p>
${d.html}
<p>If you've already paid, any refund follows our <a href="${SITE()}/terms" style="color:#0f172a">cancellation policy</a>, and our team will contact you about it.</p>
${button(`${SITE()}/profile`, "View your orders")}
<p style="color:#64748b">Didn't expect this, or want to place it again? Message us on WhatsApp at ${WHATSAPP_DISPLAY}.</p>`),
      `Hi ${name},\n\nYour order ${orderNo(o._id)} has been cancelled.\n\n${d.text}\n\nIf you've already paid, any refund follows our cancellation policy (${SITE()}/terms), and our team will contact you about it.\n\nView your orders: ${SITE()}/profile`,
    ),
  );
}
