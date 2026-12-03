// Every service EduWrites offers. Each one gets a page at /services/<slug>
// that uses the same layout as the home page, with its own heading and
// intro. Add a service here and it appears in the header menu, footer,
// sitemap and home page automatically.

import type { OrderType } from "@/lib/orderPricing";

export interface Service {
  slug: string;
  /** Short name used in menus and links. */
  name: string;
  /** Page heading (H1). */
  h1: string;
  /** Hero paragraph, also used as the meta description. */
  intro: string;
  /** Preselects the price calculator. `paper` is a PAPER_TYPES value. */
  order: { type: OrderType; paper: string };
}

const w = (paper: string) => ({ type: "writing" as const, paper });

export const SERVICES: Service[] = [
  {
    slug: "essay",
    name: "Essay",
    h1: "Essay writing service",
    intro:
      "Argumentative, analytical and reflective essays written from scratch by a writer in your subject, structured to your rubric and cited in your style.",
    order: w("essay"),
  },
  {
    slug: "assignment",
    name: "Assignment",
    h1: "Assignment writing service",
    intro:
      "Assignments in any subject answered point by point against your brief and marking criteria, by a writer who has studied the topic at your level.",
    order: w("assignment"),
  },
  {
    slug: "research-proposal",
    name: "Research proposal",
    h1: "Research proposal writing",
    intro:
      "Research proposals with a clear problem statement, aims, methodology and timeline, ready to send to your supervisor, ethics board or funding panel.",
    order: w("research-proposal"),
  },
  {
    slug: "report",
    name: "Report",
    h1: "Report writing service",
    intro:
      "Business, technical and academic reports with an executive summary, clear findings and practical recommendations, structured exactly as your brief asks.",
    order: w("report"),
  },
  {
    slug: "research",
    name: "Research paper",
    h1: "Research paper writing service",
    intro:
      "Research papers built on peer-reviewed sources, with a focused question, rigorous analysis and accurate citations in APA, MLA, Harvard or Chicago.",
    order: w("research-paper"),
  },
  {
    slug: "research-publication",
    name: "Research paper for publication",
    h1: "Research paper writing for journal publication",
    intro:
      "Manuscripts prepared for peer-reviewed journals: a sharp contribution, a structure that follows the journal's author guidelines, and help responding to reviewers.",
    order: w("research-publication"),
  },
  {
    slug: "case-study",
    name: "Case study",
    h1: "Case study writing",
    intro:
      "Business, nursing, law and psychology case studies that identify the real issues, apply the right frameworks and make well-argued recommendations.",
    order: w("case-study"),
  },
  {
    slug: "literature-review",
    name: "Literature review",
    h1: "Literature review writing",
    intro:
      "Systematic and narrative literature reviews that map the research, compare findings and identify the gap your own study will fill.",
    order: w("literature-review"),
  },
  {
    slug: "thesis",
    name: "Thesis",
    h1: "Thesis writing service",
    intro:
      "Full theses or single chapters, from introduction to conclusion, written by a specialist in your field with drafts along the way for your supervisor's feedback.",
    order: w("thesis"),
  },
  {
    slug: "dissertation",
    name: "Dissertation",
    h1: "Dissertation writing service",
    intro:
      "Complete dissertations or individual chapters, from introduction to conclusion, written to your university's guidelines with sound methodology and full referencing.",
    order: w("dissertation"),
  },
  {
    slug: "article",
    name: "Article",
    h1: "Article writing service",
    intro:
      "Well-researched academic and professional articles, from opinion pieces to review articles, written in a clear voice for your target journal, magazine or blog.",
    order: w("article"),
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
