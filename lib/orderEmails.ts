// Emails about orders: confirmation to the student, an alert to the team,
// "delivered", "completed" and "cancelled" to the student when the admin
// changes the status, and an alert to the team when a student asks for a revision. Student
// emails use the language the order was placed in; the team alert is
// English. Sending never blocks or breaks the order; failures are logged.
import { getDB } from "@/lib/db";
import { emailButton, escape, layout, send } from "@/lib/email";
import { LEVELS, formatMoney } from "@/lib/orderPricing";
import type { OrderOut } from "@/lib/orders";
import { lastDeliveryAt, revisionDays, revisionUntil } from "@/lib/revisionWindow";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { isLocale, localePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fill } from "@/lib/i18n/format";
import { levelLabel, paperFromLabel, subjectLabel } from "@/lib/i18n/options";

const SITE = () => (process.env.APP_URL || "https://eduwrites.com").replace(/\/$/, "");
const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;
const langOf = (o: OrderOut): Locale => (isLocale(o.locale) ? o.locale : "en");
const when = (iso: string | undefined, lang: string) =>
  iso
    ? new Date(iso).toLocaleString(lang === "en" ? "en-GB" : lang, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      }) + " (UTC)"
    : "";

function table(rows: [string, string][]) {
  const shown = rows.filter(([, v]) => v);
  return {
    html: `<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;margin:16px 0">${shown
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;color:#64748b;white-space:nowrap">${escape(k)}</td><td style="padding:6px 0;font-weight:bold">${escape(v)}</td></tr>`,
      )
      .join("")}</table>`,
    text: shown.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
}

/** Order details in the student's language. */
function studentRows(o: OrderOut, lang: Locale) {
  const t = getDictionary(lang);
  const r = t.email.rows;
  return table([
    [r.order, orderNo(o._id)],
    [r.service, t.options.orderTypes[o.orderType === "editing" ? "editing" : "writing"]],
    [r.paper, paperFromLabel(t.options, o.paperType) || o.service || ""],
    [r.subject, o.subject ? subjectLabel(t.options, o.subject) + (o.subjectDetail ? ` (${o.subjectDetail})` : "") : ""],
    [r.level, levelLabel(t.options, o.academicLevel)],
    [r.length, o.wordCount ? fill(t.calculator.words, { n: o.wordCount.toLocaleString(lang) }) : ""],
    [r.deadline, when(o.deadline, lang)],
    [r.price, o.budget !== undefined ? formatMoney(o.budget, o.currency) : ""],
  ]);
}

/** Order details for the team, in English. */
function teamRows(o: OrderOut) {
  return table([
    ["Order", orderNo(o._id)],
    ["Service", o.orderType === "editing" ? "Editing & Proofreading" : "Writing"],
    ["Paper", o.paperType ?? o.service ?? ""],
    ["Subject", (o.subject ?? "") + (o.subjectDetail ? ` (${o.subjectDetail})` : "")],
    ["Level", LEVELS.find((l) => l.value === o.academicLevel)?.label ?? o.academicLevel ?? ""],
    ["Length", o.wordCount ? `${o.wordCount.toLocaleString("en-US")} words` : ""],
    ["Deadline", when(o.deadline, "en")],
    ["Price", o.budget !== undefined ? formatMoney(o.budget, o.currency) : ""],
    ["Site language", o.locale ?? "en"],
  ]);
}

/** Everyone who should hear about new orders: all admins, plus ORDER_NOTIFY_EMAIL if set. */
async function teamEmails(): Promise<string[]> {
  const db = await getDB();
  const { results } = await db
    .prepare(`SELECT email FROM users WHERE role IN ('admin', 'super_admin')`)
    .all<{ email: string }>();
  const list = results.map((r) => r.email);
  const extra = process.env.ORDER_NOTIFY_EMAIL;
  if (extra) list.push(...extra.split(",").map((e) => e.trim()).filter(Boolean));
  return [...new Set(list.map((e) => e.toLowerCase()))];
}

async function safely(label: string, job: () => Promise<void>) {
  try {
    await job();
  } catch (err) {
    console.error(`Order email failed (${label}):`, err instanceof Error ? err.message : err);
  }
}

const studentOf = (o: OrderOut) => ({ to: o.user?.email || o.email, name: o.user?.name || o.fullName || "" });

/** After an order is placed: confirmation to the student and an alert to the team. */
export async function sendNewOrderEmails(o: OrderOut) {
  const { to, name } = studentOf(o);
  const lang = langOf(o);
  const e = getDictionary(lang).email;
  const d = studentRows(o, lang);
  const profile = SITE() + localePath(lang, "/profile");
  const no = orderNo(o._id);
  const team = teamRows(o);
  const files = o.attachments?.length ?? 0;
  // Paid by bank transfer: the team still has to confirm the payment.
  const bankCheck = o.paymentChoice === "bank_transfer" && !o.payment;

  await Promise.all([
    to &&
      safely("student confirmation", () =>
        send(
          to,
          fill(e.receivedSubject, { no }),
          layout(
            `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(e.receivedIntro)}</p>
${bankCheck ? `<p>${escape(e.bankReceivedNote)}</p>` : ""}
${d.html}
${emailButton(profile, e.viewOrder)}
<p style="color:#64748b">${escape(fill(e.questions, { phone: WHATSAPP_DISPLAY }))}</p>`,
            e.footer,
          ),
          `${fill(e.hi, { name })}\n\n${e.receivedIntro}${bankCheck ? `\n\n${e.bankReceivedNote}` : ""}\n\n${d.text}\n\n${e.viewOrder}: ${profile}`,
        ),
      ),
    safely("team alert", async () => {
      const recipients = await teamEmails();
      if (recipients.length === 0) return;
      await send(
        recipients,
        `${bankCheck ? "Check bank transfer: new order" : "New order"} ${no} – ${o.budget !== undefined ? formatMoney(o.budget, o.currency) : ""}`,
        layout(`<p><strong>A new order was placed.</strong></p>
${
  bankCheck
    ? `<p style="border-left:4px solid #ff6d1b;padding:8px 14px;background:#fff7f0"><strong>Paid by bank transfer.</strong> The student uploaded a receipt. Check that ${escape(o.budget !== undefined ? formatMoney(o.budget, o.currency) : "the amount")}${o.currency === "USD" ? " (sent in £ at that day's rate, to your GBP account)" : ""} with reference ${escape(no)} arrived in your bank account, then click <strong>Confirm payment</strong> in the admin panel before starting work.</p>`
    : ""
}
<p>Student: ${escape(name)}${to ? ` (${escape(to)})` : ""}${o.whatsapp ? `<br>WhatsApp: ${escape(o.whatsapp)}` : ""}</p>
${team.html}
<p>Files attached by the student: <strong>${files}</strong></p>
${emailButton(`${SITE()}/admin/orders/${o._id}`, "Open in admin")}`),
        `New order ${no}${bankCheck ? " (bank transfer: check the receipt, then Confirm payment)" : ""}\nStudent: ${name} ${to ?? ""}\n\n${team.text}\n\nFiles attached: ${files}\n\nOpen in admin: ${SITE()}/admin/orders/${o._id}`,
      );
    }),
  ]);
}

/**
 * When the team delivers an order (or a revision, or more files): tell the
 * student, with the team's message and the files of this delivery.
 */
export async function sendOrderDeliveredEmail(o: OrderOut) {
  const { to, name } = studentOf(o);
  if (!to) return;
  const lang = langOf(o);
  const e = getDictionary(lang).email;
  const no = orderNo(o._id);
  const profile = SITE() + localePath(lang, "/profile") + `#order-${o._id}`;
  const latest = o.deliveries[o.deliveries.length - 1];
  const files = latest?.files ?? o.deliverables ?? [];
  const message = latest?.message ?? "";
  const list = files.length
    ? `<ul style="padding-left:18px">${files.map((f) => `<li>${escape(f.filename)}</li>`).join("")}</ul>`
    : "";
  // How long the student can ask for a revision (then the order completes by itself).
  const until = revisionUntil(lastDeliveryAt(o.deliveries) ?? new Date().toISOString(), o.wordCount);
  const revisionText = until
    ? fill(e.revisionWindow, {
        date: new Date(until).toLocaleDateString(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "long", year: "numeric" }),
        days: revisionDays(o.wordCount),
      })
    : e.revisionNote;
  const note = message
    ? `<p style="margin:16px 0 4px;color:#64748b">${escape(e.teamMessage)}</p>
<p style="white-space:pre-wrap;border-left:4px solid #c9a14a;padding:8px 14px;background:#faf6ec;margin:0 0 16px">${escape(message)}</p>`
    : "";
  await safely("order delivered", () =>
    send(
      to,
      fill(e.deliveredSubject, { no }),
      layout(
        `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(fill(e.deliveredIntro, { no }))}${files.length ? ` ${escape(e.filesReady)}` : ""}</p>
${list}
${note}
${emailButton(profile, e.downloadFiles)}
<p style="color:#64748b">${escape(revisionText)}</p>
<p style="color:#64748b">${escape(fill(e.questions, { phone: WHATSAPP_DISPLAY }))}</p>`,
        e.footer,
      ),
      `${fill(e.hi, { name })}\n\n${fill(e.deliveredIntro, { no })}${files.length ? `\n${files.map((f) => f.filename).join(", ")}` : ""}${message ? `\n\n${e.teamMessage}\n${message}` : ""}\n\n${e.downloadFiles}: ${profile}\n\n${revisionText}`,
    ),
  );
}

/** When the team marks an order completed: thank the student; files stay in the profile. */
export async function sendOrderCompletedEmail(o: OrderOut) {
  const { to, name } = studentOf(o);
  if (!to) return;
  const lang = langOf(o);
  const e = getDictionary(lang).email;
  const no = orderNo(o._id);
  const profile = SITE() + localePath(lang, "/profile") + `#order-${o._id}`;
  await safely("order completed", () =>
    send(
      to,
      fill(e.completedSubject, { no }),
      layout(
        `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(fill(e.completedIntro, { no }))}</p>
<p>${escape(e.completedFiles)}</p>
${emailButton(profile, e.viewOrder)}
<p style="color:#64748b">${escape(fill(e.questions, { phone: WHATSAPP_DISPLAY }))}</p>`,
        e.footer,
      ),
      `${fill(e.hi, { name })}\n\n${fill(e.completedIntro, { no })}\n\n${e.completedFiles}\n\n${e.viewOrder}: ${profile}`,
    ),
  );
}

/** When a student asks for a revision: alert the team (English). */
export async function sendRevisionRequestEmail(o: OrderOut) {
  const revision = o.revisions[o.revisions.length - 1];
  if (!revision) return;
  const no = orderNo(o._id);
  const { to, name } = studentOf(o);
  const team = teamRows(o);
  const files = revision.files.map((f) => f.filename);
  await safely("revision request", async () => {
    const recipients = await teamEmails();
    if (recipients.length === 0) return;
    await send(
      recipients,
      `Revision requested: order ${no}`,
      layout(`<p><strong>The student asked for a revision of order ${no}.</strong></p>
<p>Student: ${escape(name)}${to ? ` (${escape(to)})` : ""}</p>
<p style="white-space:pre-wrap;border-left:4px solid #ff6d1b;padding:8px 14px;background:#fff7f0">${escape(revision.message)}</p>
<p>Files attached: <strong>${files.length}</strong>${files.length ? ` (${files.map(escape).join(", ")})` : ""}</p>
${team.html}
${emailButton(`${SITE()}/admin/orders/${o._id}`, "Open in admin")}`),
      `Revision requested: order ${no}\nStudent: ${name} ${to ?? ""}\n\n${revision.message}\n\nFiles attached: ${files.length}\n\n${team.text}\n\nOpen in admin: ${SITE()}/admin/orders/${o._id}`,
    );
  });
}

/** When the team cancels an order: let the student know. */
export async function sendOrderCancelledEmail(o: OrderOut) {
  const { to, name } = studentOf(o);
  if (!to) return;
  const lang = langOf(o);
  const e = getDictionary(lang).email;
  const no = orderNo(o._id);
  const d = studentRows(o, lang);
  const profile = SITE() + localePath(lang, "/profile");
  const terms = SITE() + localePath(lang, "/terms");
  await safely("order cancelled", () =>
    send(
      to,
      fill(e.cancelledSubject, { no }),
      layout(
        `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(fill(e.cancelledIntro, { no }))}</p>
${d.html}
<p>${escape(e.refundBefore)} <a href="${terms}" style="color:#0f172a">${escape(e.refundPolicy)}</a>${escape(e.refundAfter)}</p>
${emailButton(profile, e.viewOrders)}
<p style="color:#64748b">${escape(fill(e.cancelledNote, { phone: WHATSAPP_DISPLAY }))}</p>`,
        e.footer,
      ),
      `${fill(e.hi, { name })}\n\n${fill(e.cancelledIntro, { no })}\n\n${d.text}\n\n${e.refundBefore} ${e.refundPolicy} (${terms})${e.refundAfter}\n\n${e.viewOrders}: ${profile}`,
    ),
  );
}

/** The team confirmed a bank transfer: tell the student work is starting. */
export async function sendPaymentConfirmedEmail(o: OrderOut) {
  const { to, name } = studentOf(o);
  if (!to) return;
  const lang = langOf(o);
  const e = getDictionary(lang).email;
  const no = orderNo(o._id);
  const profile = SITE() + localePath(lang, "/profile") + `#order-${o._id}`;
  await safely("payment confirmed", () =>
    send(
      to,
      fill(e.paymentConfirmedSubject, { no }),
      layout(
        `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(fill(e.paymentConfirmedIntro, { no }))}</p>
${emailButton(profile, e.viewOrder)}
<p style="color:#64748b">${escape(fill(e.questions, { phone: WHATSAPP_DISPLAY }))}</p>`,
        e.footer,
      ),
      `${fill(e.hi, { name })}\n\n${fill(e.paymentConfirmedIntro, { no })}\n\n${e.viewOrder}: ${profile}`,
    ),
  );
}

/** The team couldn't find the bank transfer: ask the student to check it and send the receipt again. */
export async function sendReceiptRejectedEmail(o: OrderOut, reason: string) {
  const { to, name } = studentOf(o);
  if (!to) return;
  const lang = langOf(o);
  const e = getDictionary(lang).email;
  const no = orderNo(o._id);
  const profile = SITE() + localePath(lang, "/profile") + `#order-${o._id}`;
  const note = reason
    ? `<p style="margin:16px 0 4px;color:#64748b">${escape(e.teamMessage)}</p>
<p style="white-space:pre-wrap;border-left:4px solid #c9a14a;padding:8px 14px;background:#faf6ec;margin:0 0 16px">${escape(reason)}</p>`
    : "";
  await safely("receipt rejected", () =>
    send(
      to,
      fill(e.receiptRejectedSubject, { no }),
      layout(
        `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(fill(e.receiptRejectedIntro, { no }))}</p>
${note}
<p>${escape(e.receiptRejectedAction)}</p>
${emailButton(profile, e.viewOrder)}
<p style="color:#64748b">${escape(fill(e.questions, { phone: WHATSAPP_DISPLAY }))}</p>`,
        e.footer,
      ),
      `${fill(e.hi, { name })}\n\n${fill(e.receiptRejectedIntro, { no })}${reason ? `\n\n${e.teamMessage}\n${reason}` : ""}\n\n${e.receiptRejectedAction}\n\n${e.viewOrder}: ${profile}`,
    ),
  );
}
