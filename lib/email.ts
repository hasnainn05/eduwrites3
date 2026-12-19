import { EMAIL_LOGO_PNG_BASE64 } from "@/lib/emailLogo";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fill } from "@/lib/i18n/format";
// Sends account emails through Resend (https://resend.com).
// Without RESEND_API_KEY (local development) the email is printed to the
// server log instead, so codes and links can still be tested.

export function appUrl(req?: Request) {
  const fromEnv = process.env.APP_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  return req ? new URL(req.url).origin : "";
}

export async function send(
  to: string | string[],
  subject: string,
  html: string,
  text: string,
  opts: { replyTo?: string } = {},
) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "EduWrites <no-reply@eduwrites.com>";
  if (!key) {
    console.log(`[email] To: ${to}\nSubject: ${subject}\n\n${text}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text,
      reply_to: opts.replyTo,
      attachments: html.includes(LOGO_URL)
        ? [
            {
              filename: "eduwrites-logo.png",
              content: EMAIL_LOGO_PNG_BASE64,
              content_id: LOGO_CID,
              content_type: "image/png",
            },
          ]
        : undefined,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    throw new Error("We couldn't send the email. Please try again in a moment.");
  }
}

export const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// The logo is attached to each email and shown with cid:, so it appears
// without the mail app having to download it from the website.
const LOGO_CID = "eduwrites-logo";
const LOGO_URL = `cid:${LOGO_CID}`;

export function layout(
  body: string,
  footer = "You received this email because of an action on your EduWrites account.",
  opts: { logo?: string; footerHtml?: string } = {},
) {
  // Arabic emails read right to left.
  const dir = /[\u0600-\u06FF]/.test(body) ? ' dir="rtl"' : "";
  return `<!doctype html><html${dir}><body style="margin:0;background:#f5f6f8;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:12px;padding:32px">
<tr><td style="padding-bottom:24px">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="vertical-align:middle"><img src="${opts.logo ? escape(opts.logo) : LOGO_URL}" width="40" height="40" alt="EduWrites" style="display:block;border:0;border-radius:8px"></td>
<td style="vertical-align:middle;padding-left:10px;font-size:22px;font-weight:bold;color:#0f172a">EduWrites</td>
</tr></table>
</td></tr>
<tr><td style="font-size:15px;line-height:1.6">${body}</td></tr>
</table>
<p style="font-size:12px;color:#64748b;margin-top:16px">${opts.footerHtml ?? escape(footer)}</p>
</td></tr></table></body></html>`;
}

/** The orange call-to-action button used in emails. */
export const emailButton = (href: string, label: string) =>
  `<p style="margin:28px 0"><a href="${escape(href)}" style="background:#ff6d1b;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:6px;display:inline-block">${escape(label)}</a></p>`;

export async function sendVerificationCode(to: string, name: string, code: string, minutes: number, lang: Locale) {
  const e = getDictionary(lang).email;
  await send(
    to,
    fill(e.codeSubject, { code }),
    layout(
      `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(e.codeIntro)}</p>
<p style="font-size:32px;font-weight:bold;letter-spacing:8px;margin:24px 0">${code}</p>
<p style="color:#64748b">${escape(fill(e.codeExpires, { n: minutes }))}</p>`,
      e.footer,
    ),
    `${fill(e.hi, { name })}\n\n${fill(e.codeText, { code, n: minutes })}\n\n${fill(e.codeExpires, { n: minutes })}`,
  );
}

export async function sendPasswordReset(to: string, name: string, link: string, minutes: number, lang: Locale) {
  const e = getDictionary(lang).email;
  await send(
    to,
    e.resetSubject,
    layout(
      `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(e.resetIntro)}</p>
${emailButton(link, e.resetButton)}
<p style="color:#64748b">${escape(fill(e.resetExpires, { n: minutes }))}</p>`,
      e.footer,
    ),
    `${fill(e.hi, { name })}\n\n${e.resetIntro}\n${link}\n\n${fill(e.resetExpires, { n: minutes })}`,
  );
}

export async function sendPasswordChanged(to: string, name: string, lang: Locale) {
  const e = getDictionary(lang).email;
  await send(
    to,
    e.changedSubject,
    layout(
      `<p>${escape(fill(e.hi, { name }))}</p>
<p>${escape(e.changedIntro)}</p>
<p style="color:#64748b">${escape(e.changedWarning)}</p>`,
      e.footer,
    ),
    `${fill(e.hi, { name })}\n\n${e.changedIntro}\n\n${e.changedWarning}`,
  );
}
