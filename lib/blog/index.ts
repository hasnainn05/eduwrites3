// The blog: the same articles in every language, each with its own address
// (slug) so search results show a native title and URL.
import { LOCALES, localePath, type Locale } from "@/lib/i18n/config";
import { POST_META, type BlogPost, type PostId } from "@/lib/blog/types";
import en from "@/content/blog/en";
import fr from "@/content/blog/fr";
import de from "@/content/blog/de";
import es from "@/content/blog/es";
import it from "@/content/blog/it";
import pt from "@/content/blog/pt";
import nl from "@/content/blog/nl";

export { POST_META, type BlogPost, type PostId };

const ALL: Record<Locale, BlogPost[]> = { en, fr, de, es, it, pt, nl };
const IDS = Object.keys(POST_META) as PostId[];

// Every language must have every article, once (checked at build time).
for (const lang of LOCALES) {
  const ids = ALL[lang].map((p) => p.id).sort().join();
  if (ids !== [...IDS].sort().join()) throw new Error(`Blog: ${lang} must have exactly the articles ${IDS.join(", ")}`);
}

/** Articles in a language, in the order of POST_META. */
export const postsFor = (lang: Locale) => IDS.map((id) => ALL[lang].find((p) => p.id === id)!);

export const getPost = (lang: Locale, slug: string) => ALL[lang].find((p) => p.slug === slug);

/** The same article's path in every language, for hreflang links. */
export const postPaths = (id: PostId) =>
  Object.fromEntries(LOCALES.map((l) => [l, `/blog/${ALL[l].find((p) => p.id === id)!.slug}`])) as Record<Locale, string>;

export const postHref = (lang: Locale, post: BlogPost) => localePath(lang, `/blog/${post.slug}`);

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 220));
