import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import Markdown, { tableOfContents } from "@/components/blog/Markdown";
import SchemaScript from "@/components/SchemaScript";
import { POST_META, getPost, postHref, postPaths, postsFor, readingMinutes } from "@/lib/blog";
import { LOCALES, SITE_URL, localePath, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/format";
import { pageLang, pageMetadata } from "@/lib/i18n/page";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => postsFor(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await pageLang(params);
  const post = getPost(lang, slug);
  if (!post) return {};
  return pageMetadata(lang, `/blog/${slug}`, `${post.title} | EduWrites`, post.description, {
    paths: postPaths(post.id),
    type: "article",
  });
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const { lang, t } = await pageLang(params);
  const post = getPost(lang, slug);
  if (!post) notFound();
  const b = t.blog;
  const meta = POST_META[post.id];
  const service = t.services[meta.service];
  const url = SITE_URL + postHref(lang, post);
  const toc = tableOfContents(post.body);
  const href = (p: string) => localePath(lang as Locale, p);
  const others = postsFor(lang).filter((p) => p.id !== post.id);

  return (
    <article className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <SchemaScript schema={blogPostingSchema(lang, post, url, meta.date, post.body.split(/\s+/).length, meta.updated)} />
      <SchemaScript schema={faqSchema(post.faqs)} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: t.home.breadcrumbHome, url: SITE_URL + href("/") },
          { name: b.breadcrumb, url: SITE_URL + href("/blog") },
          { name: post.title, url },
        ])}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link href={href("/")} className="hover:text-ink">{t.home.breadcrumbHome}</Link>
        <ChevronRight size={14} aria-hidden />
        <Link href={href("/blog")} className="hover:text-ink">{b.breadcrumb}</Link>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.description}</p>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span>{b.by}</span>
          <span aria-hidden>·</span>
          <time dateTime={meta.date}>{formatDate(meta.date, lang)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1"><Clock size={13} aria-hidden /> {fill(b.minutes, { n: readingMinutes(post.body) })}</span>
        </p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 max-w-3xl">
          {/* Short answers first: readers and AI assistants quote these. */}
          <section aria-labelledby="key-takeaways" className="mb-6 rounded-xl border border-[#5b21b6]/20 bg-[#f6f2fe] p-5 sm:p-6">
            <h2 id="key-takeaways" className="text-xs font-bold uppercase tracking-[0.14em] text-[#5b21b6]">
              {b.takeaways}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {post.takeaways.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c3aed]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          {toc.length > 2 && (
            <nav aria-label={b.contents} className="rounded-xl border border-border bg-secondary/60 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{b.contents}</p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm marker:text-muted-foreground">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-ink hover:underline">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <Markdown body={post.body} lang={lang} />

          <section aria-labelledby="article-faq" className="mt-14">
            <h2 id="article-faq" className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              {b.faqTitle}
            </h2>
            <div className="mt-5 divide-y divide-border rounded-xl border border-border bg-white">
              {post.faqs.map((f) => (
                <div key={f.question} className="px-5 py-5">
                  <h3 className="font-semibold text-ink">{f.question}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/90">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl bg-ink p-6 text-white">
            <p className="font-serif text-xl font-medium">{b.ctaTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{fill(b.ctaText, { service: service.name })}</p>
            <Link
              href={href(`/services/${meta.service}`)}
              className="mt-5 flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-4 py-3 text-sm font-semibold text-white hover:brightness-110"
            >
              {b.ctaButton} <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{b.moreTitle}</p>
            <ul className="mt-3 space-y-3">
              {others.map((p) => (
                <li key={p.id}>
                  <Link href={postHref(lang, p)} className="text-sm font-medium leading-snug text-ink hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
