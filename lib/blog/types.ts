/** One article in one language. The body is light Markdown (see components/blog/Markdown). */
export interface BlogPost {
  id: PostId;
  /** Address in this language: /fr/blog/<slug>. */
  slug: string;
  title: string;
  /** Search result description, 70–158 characters. */
  description: string;
  body: string;
}

/** Every article, with the facts that are the same in every language. */
export const POST_META = {
  "dissertation-structure": { date: "2026-12-10", service: "dissertation" },
  "literature-review": { date: "2026-12-10", service: "literature-review" },
  "citation-styles": { date: "2026-12-10", service: "research" },
  "research-proposal": { date: "2026-12-10", service: "research-proposal" },
  "essay-introduction": { date: "2026-12-10", service: "essay" },
} as const;

export type PostId = keyof typeof POST_META;
