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
      "Our essay writing service delivers original, plagiarism-free argumentative, analytical and reflective essays written from scratch by subject-expert writers — structured to your rubric, cited in any style and delivered on time.",
    order: w("essay"),
  },
  {
    slug: "assignment",
    name: "Assignment",
    h1: "Assignment writing service",
    intro:
      "Our assignment writing service answers any assignment point by point against your brief and marking criteria, written by a specialist in your subject — original, fully referenced and delivered before your deadline.",
    order: w("assignment"),
  },
  {
    slug: "research-proposal",
    name: "Research proposal",
    h1: "Research proposal writing",
    intro:
      "Our research proposal writing service delivers proposals with a clear problem statement, aims, methodology and timeline — written by academic experts and ready for your supervisor, ethics board or funding panel.",
    order: w("research-proposal"),
  },
  {
    slug: "report",
    name: "Report",
    h1: "Report writing service",
    intro:
      "Our report writing service produces business, technical and academic reports with an executive summary, clear findings and practical recommendations — formatted exactly to your brief and delivered on time.",
    order: w("report"),
  },
  {
    slug: "research",
    name: "Research paper",
    h1: "Research paper writing service",
    intro:
      "Our research paper writing service delivers papers built on peer-reviewed sources, with a focused research question, rigorous analysis and accurate citations in APA, MLA, Harvard or Chicago — original and plagiarism-free.",
    order: w("research-paper"),
  },
  {
    slug: "research-publication",
    name: "Research paper for publication",
    h1: "Research paper writing for journal publication",
    intro:
      "Our journal publication service prepares peer-review-ready manuscripts written to your target journal's author guidelines — a sharp contribution, publication-standard structure and expert help responding to reviewers.",
    order: w("research-publication"),
  },
  {
    slug: "case-study",
    name: "Case study",
    h1: "Case study writing",
    intro:
      "Our case study writing service delivers business, nursing, law and psychology case studies that pinpoint the real issues, apply the right frameworks and argue clear, evidence-based recommendations.",
    order: w("case-study"),
  },
  {
    slug: "literature-review",
    name: "Literature review",
    h1: "Literature review writing",
    intro:
      "Our literature review writing service maps the existing research, compares findings and identifies the gap your study will fill — delivered as a systematic or narrative review with full, accurate referencing.",
    order: w("literature-review"),
  },
  {
    slug: "thesis",
    name: "Thesis",
    h1: "Thesis writing service",
    intro:
      "Our thesis writing service delivers full theses or single chapters, from introduction to conclusion, written by a specialist in your field to your university's guidelines — with drafts along the way for your supervisor's feedback.",
    order: w("thesis"),
  },
  {
    slug: "dissertation",
    name: "Dissertation",
    h1: "Dissertation writing service",
    intro:
      "Our dissertation writing service delivers complete dissertations or individual chapters, from introduction to conclusion, written to your university's guidelines with sound methodology and accurate referencing throughout.",
    order: w("dissertation"),
  },
  {
    slug: "article",
    name: "Article",
    h1: "Article writing service",
    intro:
      "Our article writing service delivers well-researched academic and professional articles — from opinion pieces to review articles — written in a clear, publication-ready voice for your target journal, magazine or blog.",
    order: w("article"),
  },
  {
    slug: "data-analysis",
    name: "Data analysis (interviews, SPSS, Stata, R, Python, NVivo, Excel…)",
    h1: "Data analysis help: interviews, SPSS, R, NVivo and more",
    intro:
      "Our data analysis service turns your survey, experimental or interview data into clear, correctly reported results — statistics in SPSS, R, Stata or Python, qualitative coding in NVivo, ATLAS.ti or MAXQDA, and a results chapter written to your university's guidelines.",
    order: w("data-analysis"),
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
