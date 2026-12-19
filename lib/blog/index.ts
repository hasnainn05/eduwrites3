// The blog: the same articles in every language, each with its own address
// (slug) so search results show a native title and URL.
import { LOCALES, localePath, type Locale } from "@/lib/i18n/config";
import { POST_META, type BlogArticle, type BlogPost, type PostId, type PostQA } from "@/lib/blog/types";
import en from "@/content/blog/en";
import fr from "@/content/blog/fr";
import de from "@/content/blog/de";
import es from "@/content/blog/es";
import it from "@/content/blog/it";
import pt from "@/content/blog/pt";
import nl from "@/content/blog/nl";
import enMore from "@/content/blog/more/en";
import frMore from "@/content/blog/more/fr";
import deMore from "@/content/blog/more/de";
import esMore from "@/content/blog/more/es";
import itMore from "@/content/blog/more/it";
import ptMore from "@/content/blog/more/pt";
import nlMore from "@/content/blog/more/nl";
import enQA from "@/content/blog/qa/en";
import frQA from "@/content/blog/qa/fr";
import deQA from "@/content/blog/qa/de";
import esQA from "@/content/blog/qa/es";
import itQA from "@/content/blog/qa/it";
import ptQA from "@/content/blog/qa/pt";
import nlQA from "@/content/blog/qa/nl";
import ar from "@/content/blog/ar";
import zh from "@/content/blog/zh";
import ru from "@/content/blog/ru";
import tr from "@/content/blog/tr";
import pl from "@/content/blog/pl";
import id from "@/content/blog/id";
import sv from "@/content/blog/sv";
import arQA from "@/content/blog/qa/ar";
import zhQA from "@/content/blog/qa/zh";
import ruQA from "@/content/blog/qa/ru";
import trQA from "@/content/blog/qa/tr";
import plQA from "@/content/blog/qa/pl";
import idQA from "@/content/blog/qa/id";
import svQA from "@/content/blog/qa/sv";

export { POST_META, type BlogPost, type PostId };

const ARTICLES: Record<Locale, BlogArticle[]> = {
  en: [...en, ...enMore],
  fr: [...fr, ...frMore],
  de: [...de, ...deMore],
  es: [...es, ...esMore],
  it: [...it, ...itMore],
  pt: [...pt, ...ptMore],
  nl: [...nl, ...nlMore],
  ar,
  zh,
  ru,
  tr,
  pl,
  id,
  sv,
};
const QA: Record<Locale, Record<PostId, PostQA>> = { en: enQA, fr: frQA, de: deQA, es: esQA, it: itQA, pt: ptQA, nl: nlQA, ar: arQA, zh: zhQA, ru: ruQA, tr: trQA, pl: plQA, id: idQA, sv: svQA };
const IDS = Object.keys(POST_META) as PostId[];

// Every language must have every article, once, each with its key takeaways
// and FAQ (checked at build time).
for (const lang of LOCALES) {
  const ids = ARTICLES[lang].map((p) => p.id).sort().join();
  if (ids !== [...IDS].sort().join()) throw new Error(`Blog: ${lang} must have exactly the articles ${IDS.join(", ")}`);
  for (const id of IDS) {
    const qa = QA[lang][id];
    if (!qa || qa.takeaways.length < 3 || qa.faqs.length < 3) throw new Error(`Blog: ${lang}/${id} needs 3+ takeaways and 3+ FAQs`);
  }
}

// Links to other guides are written "/blog/@<id>" in the newer articles:
// put in this language's address.
function linkGuides(lang: Locale, body: string) {
  return body.replace(/\/blog\/@([a-z-]+)/g, (_, id: string) => {
    const target = ARTICLES[lang].find((p) => p.id === id);
    if (!target) throw new Error(`Blog: ${lang} links to unknown article ${id}`);
    return `/blog/${target.slug}`;
  });
}

const ALL: Record<Locale, BlogPost[]> = Object.fromEntries(
  LOCALES.map((l) => [l, ARTICLES[l].map((a) => ({ ...a, body: linkGuides(l, a.body), ...QA[l][a.id] }))]),
) as Record<Locale, BlogPost[]>;

/** Articles in a language, in the order of POST_META. */
export const postsFor = (lang: Locale) => IDS.map((id) => ALL[lang].find((p) => p.id === id)!);

export const getPost = (lang: Locale, slug: string) => ALL[lang].find((p) => p.slug === slug);

/** The same article's path in every language, for hreflang links. */
export const postPaths = (id: PostId) =>
  Object.fromEntries(LOCALES.map((l) => [l, `/blog/${ALL[l].find((p) => p.id === id)!.slug}`])) as Record<Locale, string>;

export const postHref = (lang: Locale, post: BlogPost) => localePath(lang, `/blog/${post.slug}`);

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 220));
