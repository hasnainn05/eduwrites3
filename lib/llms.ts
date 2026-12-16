// /llms.txt and /llms-full.txt: plain-text descriptions of EduWrites for AI
// assistants (https://llmstxt.org), built from the English website text and
// the current prices. llms-full.txt adds every service page's details and
// the full text of every guide.
import { SERVICES } from "@/lib/services";
import { postHref, postsFor } from "@/lib/blog";
import { LOCALES, LOCALE_NAMES, SITE_URL, localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { getPrices } from "@/lib/pricingStore";
import { DATA_ANALYSIS_INCLUDED_PAGES, DEADLINES, LEVELS, WRITER_TIERS } from "@/lib/orderPricing";

export async function llmsText(full: boolean) {
  const t = getDictionary("en");
  const { prices } = await getPrices();
  const n = (v: number) => v.toFixed(2);
  const lines = [
    "# EduWrites",
    "",
    `> ${t.meta.homeDescription}`,
    "",
    "Key facts:",
    ...t.home.guarantees.map((g) => `- ${g.title}: ${g.description}`),
    `- Languages: ${LOCALES.map((l) => LOCALE_NAMES[l]).join(", ")}.`,
    `- Support: 24/7 on WhatsApp (${WHATSAPP_DISPLAY}) and by email (info@eduwrites.com).`,
    "- Payment: by card (Stripe Checkout) or bank transfer.",
    "",
    "## Prices",
    "",
    `Full price list: ${SITE_URL}/pricing`,
    "",
    "Price per page (275 words, double-spaced) with a 14-day deadline. The same number is charged in GBP in the UK, EUR in the rest of Europe and USD elsewhere.",
    "",
    ...LEVELS.map(
      (l) => `- ${l.label}: writing ${n(prices.writing[l.value])} per page, editing and proofreading ${n(prices.editing[l.value])} per page`,
    ),
    `- Research paper for publication: ${n(prices.publication)} per page at every level`,
    `- Data analysis: ${n(prices.dataAnalysis.base)} for the analysis and up to ${DATA_ANALYSIS_INCLUDED_PAGES} pages, then ${n(prices.dataAnalysis.extraPerPage)} per extra page`,
    `- Faster deadlines add: ${DEADLINES.filter((d) => d.factor > 1).map((d) => `${d.label} +${Math.round((d.factor - 1) * 100)}%`).join(", ")}. 14 and 30 days cost the base price.`,
    `- Writer choice adds: ${WRITER_TIERS.filter((w) => w.factor > 1).map((w) => `${w.label} +${Math.round((w.factor - 1) * 100)}%`).join(", ")}.`,
    "- Line spacing: 1.5 spacing counts as 1.5 pages, single spacing as 2 pages.",
    "- Included at no extra cost: formatting, reference list, plagiarism check, unlimited revisions within the original instructions.",
    "",
    "## Services",
    "",
  ];
  for (const s of SERVICES) {
    const c = t.serviceContent[s.slug];
    lines.push(`- [${t.services[s.slug].h1}](${SITE_URL}/services/${s.slug}): ${c.summary}`);
    if (full) {
      lines.push("", `  Included:`, ...c.includes.map((i) => `  - ${i}`), "");
      for (const f of c.faqs) lines.push(`  Q: ${f.question}`, `  A: ${f.answer}`, "");
    }
  }
  lines.push("", "## Guides", "");
  for (const p of postsFor("en")) {
    lines.push(`- [${p.title}](${SITE_URL}${postHref("en", p)}): ${p.description}`);
  }
  lines.push("", "## Frequently asked questions", "", ...t.home.faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]));
  lines.push(
    "## About EduWrites",
    "",
    t.about.intro,
    "",
    t.about.mission1,
    "",
    t.about.mission2,
    "",
    "How writers are chosen:",
    ...t.about.vetting.map((v) => `- ${v.title}: ${v.description}`),
    "",
    "## Pages",
    "",
    `- [Prices](${SITE_URL}/pricing): ${t.pricingPage.metaDescription}`,
    `- [Place an order](${SITE_URL}/order): ${t.meta.orderDescription}`,
    `- [About EduWrites](${SITE_URL}/about): ${t.about.metaDescription}`,
    `- [Contact](${SITE_URL}/contact): ${t.contact.metaDescription}`,
    `- [Terms of Service](${SITE_URL}/terms)`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    ...(full ? [] : [`- [Full text for AI assistants](${SITE_URL}/llms-full.txt): every service page and guide in full`]),
    "",
    "## Other languages",
    "",
    ...LOCALES.filter((l) => l !== "en").map((l) => `- [${LOCALE_NAMES[l]}](${SITE_URL}${localePath(l, "/")})`),
    "",
  );
  if (full) {
    lines.push("# Guides in full", "");
    for (const p of postsFor("en"))
      lines.push(
        `## ${p.title}`,
        "",
        `Source: ${SITE_URL}${postHref("en", p)}`,
        "",
        "Key takeaways:",
        ...p.takeaways.map((k) => `- ${k}`),
        "",
        p.body.trim(),
        "",
        "Frequently asked questions:",
        "",
        ...p.faqs.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ""]),
        "---",
        "",
      );
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
