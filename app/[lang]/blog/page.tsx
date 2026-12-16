import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { postHref, postsFor, readingMinutes } from "@/lib/blog";
import { fill } from "@/lib/i18n/format";
import SchemaScript from "@/components/SchemaScript";
import { blogIndexSchema } from "@/lib/schema";
import { SITE_URL, localePath } from "@/lib/i18n/config";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/blog", t.blog.metaTitle, t.blog.metaDescription);
}

export default async function Blog({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  const b = t.blog;
  const posts = postsFor(lang);
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pt-14 lg:px-8">
      <SchemaScript
        schema={blogIndexSchema(
          lang,
          b.metaTitle,
          b.metaDescription,
          SITE_URL + localePath(lang, "/blog"),
          posts.map((p) => ({ title: p.title, url: SITE_URL + postHref(lang, p) })),
        )}
      />
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{b.eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">{b.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{b.intro}</p>

      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={postHref(lang, post)}
              className="group flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(19,37,74,0.35)]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock size={13} aria-hidden /> {fill(b.minutes, { n: readingMinutes(post.body) })}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                {b.readMore}
                <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
