import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, FileSearch, GraduationCap, ShieldCheck, UserCheck } from "lucide-react";
import { SITE_URL, localePath } from "@/lib/i18n/config";
import SchemaScript from "@/components/SchemaScript";
import { aboutPageSchema } from "@/lib/schema";
import { rich } from "@/lib/i18n/format";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";

const VETTING_ICONS = [GraduationCap, FileSearch, BookOpenCheck, UserCheck];

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/about", t.about.metaTitle, t.about.metaDescription);
}

export default async function About({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  const a = t.about;
  const href = (p: string) => localePath(lang, p);
  return (
    <>
      <SchemaScript schema={aboutPageSchema(lang, a.metaTitle, a.metaDescription, SITE_URL + href("/about"))} />
      {/* Hero */}
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-9 sm:px-6 md:pb-24 md:pt-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{a.eyebrow}</p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              {rich(a.title, "text-ink-soft")}
            </h1>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">{a.intro}</p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <dl className="grid -translate-y-1/2 grid-cols-1 divide-y divide-border rounded-lg border border-border bg-white shadow-[0_18px_40px_-16px_rgba(19,37,74,0.2)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {t.home.stats.map((s) => (
            <div key={s.label} className="px-6 py-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-3xl font-medium text-ink">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">{a.missionTitle}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{a.mission1}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{a.mission2}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {a.values.map((v) => (
              <div key={v.title} className="rounded-lg border border-border bg-white p-6">
                <h3 className="font-serif text-xl font-medium text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vetting */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{a.writersEyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl">{a.writersTitle}</h2>
            <p className="mt-4 text-white/70">{a.writersIntro}</p>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.vetting.map((step, i) => {
              const Icon = VETTING_ICONS[i];
              return (
              <li key={step.title} className="rounded-lg border border-white/15 p-6">
                <div className="flex items-center justify-between">
                  <Icon size={22} className="text-gold" aria-hidden />
                  <span className="font-serif text-sm text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.description}</p>
              </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Promises */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-gold" aria-hidden />
          <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">{a.includesTitle}</h2>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.guarantees.map((g) => (
            <div key={g.title} className="border-t border-border pt-5">
              <h3 className="font-semibold text-ink">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg bg-gold-soft px-8 py-10 md:flex-row md:items-center md:px-12">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink">{a.ctaTitle}</h2>
            <p className="mt-2 text-muted-foreground">{a.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={href("/order")}
              className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-ink-soft"
            >
              {a.ctaStart} <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href={href("/contact")}
              className="inline-flex items-center rounded-md border border-ink px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white"
            >
              {a.ctaTalk}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
