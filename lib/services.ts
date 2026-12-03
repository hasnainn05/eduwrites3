// Every service EduWrites offers. Each one gets a page at /services/<slug>
// that uses the same layout as the home page, with its own heading, intro
// and search snippet. Add a service here and it appears in the header menu,
// footer, sitemap and price calculator automatically.

import type { OrderType } from "@/lib/orderPricing";

export type ServiceCategory =
  | "essays"
  | "assignments"
  | "research"
  | "thesis"
  | "editing";

export interface Service {
  slug: string;
  /** Short name used in menus and links. */
  name: string;
  category: ServiceCategory;
  /** Page heading (H1). */
  h1: string;
  /** Hero paragraph, also used as the meta description. */
  intro: string;
  /** Preselects the price calculator. `paper` is a PAPER_TYPES value. */
  order: { type: OrderType; paper: string };
}

export const CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: "essays", label: "Essays" },
  { id: "assignments", label: "Assignments & coursework" },
  { id: "research", label: "Research & reports" },
  { id: "thesis", label: "Thesis & dissertation" },
  { id: "editing", label: "Editing & proofreading" },
];

const w = (paper: string) => ({ type: "writing" as const, paper });
const e = (paper: string) => ({ type: "editing" as const, paper });

export const SERVICES: Service[] = [
  // Essays
  {
    slug: "essay",
    name: "Essay writing",
    category: "essays",
    h1: "Essay writing service",
    intro:
      "Argumentative, analytical and reflective essays written from scratch by a writer in your subject, structured to your rubric and cited in your style.",
    order: w("essay"),
  },
  {
    slug: "argumentative-essay",
    name: "Argumentative essay",
    category: "essays",
    h1: "Argumentative essay writing",
    intro:
      "A clear thesis, evidence from credible sources and counterarguments handled head-on. Get an argumentative essay that holds up to a critical marker.",
    order: w("essay"),
  },
  {
    slug: "persuasive-essay",
    name: "Persuasive essay",
    category: "essays",
    h1: "Persuasive essay writing",
    intro:
      "Persuasive essays that win the reader over with a confident position, well-chosen evidence and a structure that builds to a strong conclusion.",
    order: w("essay"),
  },
  {
    slug: "critical-essay",
    name: "Critical essay",
    category: "essays",
    h1: "Critical essay writing",
    intro:
      "Close reading, sharp analysis and a balanced evaluation of a text, film or theory, written by a specialist who knows the critical literature.",
    order: w("essay"),
  },
  {
    slug: "reflective-essay",
    name: "Reflective essay",
    category: "essays",
    h1: "Reflective essay writing",
    intro:
      "Reflective essays built on Gibbs, Kolb or the model your course uses, linking your experience to theory in a voice that still sounds like you.",
    order: w("essay"),
  },
  {
    slug: "admission-essay",
    name: "Admission essay",
    category: "essays",
    h1: "Admission essay writing",
    intro:
      "College and university admission essays that tell your story with focus and personality, tailored to each school's prompt and word limit.",
    order: w("admission-essay"),
  },
  {
    slug: "personal-statement",
    name: "Personal statement",
    category: "essays",
    h1: "Personal statement writing",
    intro:
      "Personal statements for UCAS, graduate school and residency applications, shaped around your achievements and the programme you're applying to.",
    order: w("personal-statement"),
  },
  {
    slug: "scholarship-essay",
    name: "Scholarship essay",
    category: "essays",
    h1: "Scholarship essay writing",
    intro:
      "Scholarship essays that answer the prompt directly and show the committee why you deserve the award, within the exact word count they set.",
    order: w("admission-essay"),
  },
  {
    slug: "law-essay",
    name: "Law essay",
    category: "essays",
    h1: "Law essay writing",
    intro:
      "Law essays and problem questions written by law graduates, with accurate case law, statute analysis and OSCOLA or Bluebook referencing.",
    order: w("essay"),
  },

  // Assignments & coursework
  {
    slug: "assignment",
    name: "Assignment writing",
    category: "assignments",
    h1: "Assignment writing service",
    intro:
      "Assignments in any subject answered point by point against your brief and marking criteria, by a writer who has studied the topic at your level.",
    order: w("assignment"),
  },
  {
    slug: "coursework",
    name: "Coursework",
    category: "assignments",
    h1: "Coursework writing service",
    intro:
      "Coursework that follows your module guide to the letter, from short written tasks to extended projects, delivered before your submission date.",
    order: w("coursework"),
  },
  {
    slug: "homework",
    name: "Homework help",
    category: "assignments",
    h1: "Homework help",
    intro:
      "Step-by-step help with homework in maths, statistics, economics, chemistry and more, with workings shown so you can follow every answer.",
    order: w("homework"),
  },
  {
    slug: "case-study",
    name: "Case study",
    category: "assignments",
    h1: "Case study writing",
    intro:
      "Business, nursing, law and psychology case studies that identify the real issues, apply the right frameworks and make practical recommendations.",
    order: w("case-study"),
  },
  {
    slug: "lab-report",
    name: "Lab report",
    category: "assignments",
    h1: "Lab report writing",
    intro:
      "Lab reports with a clear aim, method, results and discussion, written from your data by a science graduate and formatted to your department's template.",
    order: w("lab-report"),
  },
  {
    slug: "discussion-post",
    name: "Discussion post",
    category: "assignments",
    h1: "Discussion board post writing",
    intro:
      "Thoughtful discussion board posts and peer replies for Canvas, Blackboard and Moodle, referenced and written to your weekly prompt.",
    order: w("discussion-post"),
  },
  {
    slug: "capstone-project",
    name: "Capstone project",
    category: "assignments",
    h1: "Capstone project writing",
    intro:
      "Capstone projects for nursing, business, IT and education programmes, from proposal to final report, with drafts so you can give feedback.",
    order: w("capstone-project"),
  },
  {
    slug: "speech",
    name: "Speech writing",
    category: "assignments",
    h1: "Speech writing service",
    intro:
      "Speeches and presentation scripts written to be spoken aloud, timed to your slot and pitched to your audience, from class talks to conferences.",
    order: w("speech"),
  },

  // Research & reports
  {
    slug: "research",
    name: "Research paper",
    category: "research",
    h1: "Research paper writing service",
    intro:
      "Research papers built on peer-reviewed sources, with a focused question, rigorous analysis and accurate citations in APA, MLA, Harvard or Chicago.",
    order: w("research-paper"),
  },
  {
    slug: "term-paper",
    name: "Term paper",
    category: "research",
    h1: "Term paper writing service",
    intro:
      "End-of-term papers researched in depth and written to your course outline, so the paper that carries the most marks is the one you're proudest of.",
    order: w("term-paper"),
  },
  {
    slug: "literature-review",
    name: "Literature review",
    category: "research",
    h1: "Literature review writing",
    intro:
      "Systematic and narrative literature reviews that map the research, compare findings and identify the gap your own study will fill.",
    order: w("literature-review"),
  },
  {
    slug: "methodology",
    name: "Methodology",
    category: "research",
    h1: "Research methodology writing",
    intro:
      "Methodology chapters that justify your research design, sampling, data collection and analysis, written by researchers who use these methods themselves.",
    order: w("methodology"),
  },
  {
    slug: "research-proposal",
    name: "Research proposal",
    category: "research",
    h1: "Research proposal writing",
    intro:
      "Research and thesis proposals with a clear problem statement, aims, methodology and timeline, ready to send to your supervisor or funding panel.",
    order: w("research-proposal"),
  },
  {
    slug: "report",
    name: "Report writing",
    category: "research",
    h1: "Report writing service",
    intro:
      "Business, technical and academic reports with an executive summary, clear findings and recommendations, structured exactly as your brief asks.",
    order: w("report"),
  },
  {
    slug: "book-report",
    name: "Book report",
    category: "research",
    h1: "Book report writing",
    intro:
      "Book reports and reviews that summarise the plot or argument, analyse themes and give a considered verdict, by a writer who has read the book.",
    order: w("book-report"),
  },
  {
    slug: "annotated-bibliography",
    name: "Annotated bibliography",
    category: "research",
    h1: "Annotated bibliography writing",
    intro:
      "Annotated bibliographies with credible, current sources, each summarised and evaluated for relevance, and formatted in your citation style.",
    order: w("annotated-bibliography"),
  },

  // Thesis & dissertation
  {
    slug: "thesis",
    name: "Thesis writing",
    category: "thesis",
    h1: "Thesis writing service",
    intro:
      "Bachelor's and master's theses written chapter by chapter by a specialist in your field, with drafts along the way and room for your supervisor's feedback.",
    order: w("thesis"),
  },
  {
    slug: "phd-thesis",
    name: "PhD thesis",
    category: "thesis",
    h1: "PhD thesis writing support",
    intro:
      "Doctoral-level support from writers who hold a PhD themselves, for individual chapters or the full thesis, at the standard your examiners expect.",
    order: w("thesis"),
  },
  {
    slug: "dissertation",
    name: "Dissertation writing",
    category: "thesis",
    h1: "Dissertation writing service",
    intro:
      "Complete dissertations or single chapters, written to your university's guidelines with original research, sound methodology and full referencing.",
    order: w("dissertation"),
  },
  {
    slug: "dissertation-proposal",
    name: "Dissertation proposal",
    category: "thesis",
    h1: "Dissertation proposal writing",
    intro:
      "Dissertation proposals that get approved: a focused research question, a short literature review, your methodology and a realistic plan.",
    order: w("research-proposal"),
  },
  {
    slug: "dissertation-introduction",
    name: "Dissertation introduction",
    category: "thesis",
    h1: "Dissertation introduction writing",
    intro:
      "An introduction chapter that sets out your background, problem, aims and structure, so your reader knows exactly why your research matters.",
    order: w("dissertation-chapter"),
  },
  {
    slug: "dissertation-results",
    name: "Dissertation results",
    category: "thesis",
    h1: "Dissertation results chapter",
    intro:
      "Results chapters that present your findings clearly with tables and figures, using SPSS, R, Stata or NVivo analysis where you need it.",
    order: w("dissertation-chapter"),
  },
  {
    slug: "dissertation-discussion",
    name: "Dissertation discussion",
    category: "thesis",
    h1: "Dissertation discussion chapter",
    intro:
      "Discussion chapters that interpret your results against the literature, acknowledge limitations and make a convincing case for your contribution.",
    order: w("dissertation-chapter"),
  },
  {
    slug: "dissertation-abstract",
    name: "Dissertation abstract",
    category: "thesis",
    h1: "Dissertation abstract writing",
    intro:
      "A concise abstract that captures your aim, method, key findings and conclusion within your word limit, the first thing every examiner reads.",
    order: w("dissertation-chapter"),
  },

  // Editing & proofreading
  {
    slug: "proofreading",
    name: "Proofreading & editing",
    category: "editing",
    h1: "Proofreading and editing service",
    intro:
      "Grammar, clarity, structure and citation checks on work you've already written, by academic editors who keep your argument and your voice intact.",
    order: e("essay"),
  },
  {
    slug: "essay-proofreading",
    name: "Essay proofreading",
    category: "editing",
    h1: "Essay proofreading and editing",
    intro:
      "Turn a good essay into a polished one. Our editors fix grammar and flow, tighten your argument and check every reference before you submit.",
    order: e("essay"),
  },
  {
    slug: "assignment-proofreading",
    name: "Assignment proofreading",
    category: "editing",
    h1: "Assignment proofreading and editing",
    intro:
      "Assignment editing that checks your answer against the brief, corrects language errors and makes sure formatting and referencing are consistent.",
    order: e("assignment"),
  },
  {
    slug: "research-proofreading",
    name: "Research paper proofreading",
    category: "editing",
    h1: "Research paper proofreading and editing",
    intro:
      "Editing for research papers and journal manuscripts: academic tone, precise terminology, consistent citations and journal formatting requirements.",
    order: e("research-paper"),
  },
  {
    slug: "thesis-proofreading",
    name: "Thesis proofreading",
    category: "editing",
    h1: "Thesis proofreading and editing",
    intro:
      "Thesis editing by subject specialists who check language, logic and formatting across every chapter, so your submission is examiner-ready.",
    order: e("thesis"),
  },
  {
    slug: "dissertation-proofreading",
    name: "Dissertation proofreading",
    category: "editing",
    h1: "Dissertation proofreading and editing",
    intro:
      "Line-by-line dissertation editing for grammar, clarity and consistency, plus a full check of headings, tables, figures and your reference list.",
    order: e("dissertation"),
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function servicesIn(category: ServiceCategory) {
  return SERVICES.filter((s) => s.category === category);
}

/** The six core services shown on the home page and in the footer. */
export const FEATURED_SLUGS = [
  "essay",
  "assignment",
  "research",
  "thesis",
  "dissertation",
  "proofreading",
];
