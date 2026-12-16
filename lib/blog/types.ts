/** One article in one language, as written in content/blog/<lang>.ts. The body is light Markdown (see components/blog/Markdown). */
export interface BlogArticle {
  id: PostId;
  /** Address in this language: /fr/blog/<slug>. */
  slug: string;
  title: string;
  /** Search result description, 70–158 characters. */
  description: string;
  body: string;
}

export interface Faq {
  question: string;
  answer: string;
}

/** The short answers shown with an article (content/blog/qa/<lang>.ts): key takeaways at the top and an FAQ at the end. */
export interface PostQA {
  takeaways: string[];
  faqs: Faq[];
}

export type BlogPost = BlogArticle & PostQA;

/**
 * Every article, with the facts that are the same in every language, newest
 * first (the blog lists them in this order). `updated` is the last time the
 * text changed.
 */
export const POST_META = {
  "dissertation-length": { date: "2026-12-16", updated: "2026-12-16", service: "dissertation" },
  "thesis-statement": { date: "2026-12-16", updated: "2026-12-16", service: "essay" },
  "methodology-chapter": { date: "2026-12-16", updated: "2026-12-16", service: "thesis" },
  "data-analysis-method": { date: "2026-12-16", updated: "2026-12-16", service: "data-analysis" },
  "reviewer-response": { date: "2026-12-16", updated: "2026-12-16", service: "research-publication" },
  "research-problem": { date: "2026-12-16", updated: "2026-12-16", service: "dissertation" },
  "systematic-review": { date: "2026-12-16", updated: "2026-12-16", service: "literature-review" },
  "dissertation-structure": { date: "2026-12-10", updated: "2026-12-16", service: "dissertation" },
  "literature-review": { date: "2026-12-10", updated: "2026-12-16", service: "literature-review" },
  "citation-styles": { date: "2026-12-10", updated: "2026-12-16", service: "research" },
  "research-proposal": { date: "2026-12-10", updated: "2026-12-16", service: "research-proposal" },
  "essay-introduction": { date: "2026-12-10", updated: "2026-12-16", service: "essay" },
} as const;

export type PostId = keyof typeof POST_META;
