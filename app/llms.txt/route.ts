// /llms.txt: a plain-text summary of EduWrites for AI assistants
// (https://llmstxt.org). Built from the same text as the website.
import { SERVICES } from "@/lib/services";
import { postHref, postsFor } from "@/lib/blog";
import { LOCALES, LOCALE_NAMES, SITE_URL, localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export const dynamic = "force-static";

export function GET() {
  const t = getDictionary("en");
  const lines = [
    "# EduWrites",
    "",
    `> ${t.meta.homeDescription}`,
    "",
    "Key facts:",
    ...t.home.guarantees.map((g) => `- ${g.title}: ${g.description}`),
    `- Languages: ${LOCALES.map((l) => LOCALE_NAMES[l]).join(", ")}.`,
    `- Support: 24/7 on WhatsApp (${WHATSAPP_DISPLAY}) and by email (info@eduwrites.com).`,
    "- Prices are shown instantly in the price calculator and depend on the type of paper, academic level, number of pages and deadline.",
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${t.services[s.slug].h1}](${SITE_URL}/services/${s.slug}): ${t.serviceContent[s.slug].summary}`),
    "",
    "## Guides",
    "",
    ...postsFor("en").map((p) => `- [${p.title}](${SITE_URL}${postHref("en", p)}): ${p.description}`),
    "",
    "## Frequently asked questions",
    "",
    ...t.home.faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Pages",
    "",
    `- [Place an order](${SITE_URL}/order): ${t.meta.orderDescription}`,
    `- [About EduWrites](${SITE_URL}/about): ${t.about.metaDescription}`,
    `- [Contact](${SITE_URL}/contact): ${t.contact.metaDescription}`,
    `- [Terms of Service](${SITE_URL}/terms)`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    "",
    "## Other languages",
    "",
    ...LOCALES.filter((l) => l !== "en").map((l) => `- [${LOCALE_NAMES[l]}](${SITE_URL}${localePath(l, "/")})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
