import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowRight, Check } from "lucide-react";
import SchemaScript from "@/components/SchemaScript";
import { breadcrumbSchema, faqSchema, priceListSchema } from "@/lib/schema";
import { SITE_URL, localePath } from "@/lib/i18n/config";
import { fill, rich } from "@/lib/i18n/format";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";
import { deadlines, levels, writerTiers } from "@/lib/i18n/options";
import { currencyForCountry } from "@/lib/currency";
import { getPrices } from "@/lib/pricingStore";
import {
  DATA_ANALYSIS_INCLUDED_PAGES,
  LEVELS,
  PUBLICATION_PAPER,
  VOLUME_RULES,
  calculatePrice,
  deadlineFactorForHours,
  formatMoney,
} from "@/lib/orderPricing";

// Prices come from Admin > Pricing and the currency from the visitor's
// country, so this page is rendered for each visit (not cached at the edge).
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/pricing", t.pricingPage.metaTitle, t.pricingPage.metaDescription);
}

const CURRENCY_NAMES = { USD: "USD ($)", EUR: "EUR (€)", GBP: "GBP (£)" } as const;

export default async function PricingPage({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  const p = t.pricingPage;
  const o = t.options;
  const currency = currencyForCountry((await headers()).get("cf-ipcountry"));
  const { prices } = await getPrices();
  const money = (n: number) => formatMoney(n, currency);
  const href = (path: string) => localePath(lang, path);
  const url = SITE_URL + href("/pricing");

  const priceFor = (opts: { level: string; pages: number; hours: number; paper: string }) =>
    calculatePrice({ type: "writing", deadlineFactor: deadlineFactorForHours(opts.hours), prices, ...opts }).price;
  const examples = [
    priceFor({ level: "undergraduate", pages: 5, hours: 336, paper: "essay" }),
    priceFor({ level: "masters", pages: 20, hours: 168, paper: "literature-review" }),
    priceFor({ level: "masters", pages: 60, hours: 720, paper: "dissertation" }),
  ];
  const faqVars = {
    min: money(Math.min(...LEVELS.map((l) => prices.writing[l.value]))),
    ug: money(prices.writing.undergraduate),
    ma: money(prices.writing.masters),
    phd: money(prices.writing.phd),
    ex1: money(examples[0]),
    ex3: money(examples[2]),
  };
  const faqs = p.faqs.map((f) => ({ question: f.question, answer: fill(f.answer, faqVars) }));
  const lv = levels(o);
  const publicationName = o.papers[PUBLICATION_PAPER];
  const faster = deadlines(o).filter((d) => d.factor > 1);
  const tiers = writerTiers(o).filter((w) => w.factor > 1);

  const card = "rounded-xl border border-border bg-white p-6";
  const h2 = "font-serif text-2xl font-medium text-ink sm:text-3xl";
  return (
    <>
      <SchemaScript
        schema={priceListSchema(lang, p.tableTitle, url, currency, [
          ...lv.map((l) => ({ name: `${o.orderTypes.writing} · ${l.label}`, price: prices.writing[l.value] })),
          ...lv.map((l) => ({ name: `${o.orderTypes.editing} · ${l.label}`, price: prices.editing[l.value] })),
          { name: publicationName, price: prices.publication },
          { name: o.papers["data-analysis"], price: prices.dataAnalysis.base, unit: "order" },
        ])}
      />
      <SchemaScript schema={faqSchema(faqs)} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: t.home.breadcrumbHome, url: SITE_URL + href("/") },
          { name: p.eyebrow, url },
        ])}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{p.eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl [&_em]:bg-gradient-to-r [&_em]:from-[#4c1d95] [&_em]:to-[#7c3aed] [&_em]:bg-clip-text [&_em]:text-transparent">
          {rich(p.title)}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.intro}</p>
      </header>

      {/* Price per page */}
      <section className="mt-10" aria-labelledby="price-table">
        <h2 id="price-table" className={h2}>
          {p.tableTitle}
        </h2>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full text-start text-sm">
            <thead className="bg-secondary/60">
              <tr>
                <th scope="col" className="px-3 py-3 font-semibold text-ink sm:px-5">{p.levelCol}</th>
                <th scope="col" className="px-3 py-3 font-semibold text-ink sm:px-5">{o.orderTypes.writing}</th>
                <th scope="col" className="px-3 py-3 font-semibold text-ink sm:px-5">{o.orderTypes.editing}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {lv.map((l) => (
                <tr key={l.value}>
                  <th scope="row" className="px-3 py-3.5 font-medium text-ink sm:px-5">{l.label}</th>
                  <td className="px-3 py-3.5 tabular-nums text-ink sm:px-5">{fill(p.perPage, { price: money(prices.writing[l.value]) })}</td>
                  <td className="px-3 py-3.5 tabular-nums text-ink sm:px-5">{fill(p.perPage, { price: money(prices.editing[l.value]) })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {fill(p.currencyNote, { currency: CURRENCY_NAMES[currency] })}
        </p>
        <div className={`${card} mt-5`}>
          <h3 className="font-semibold text-ink">{p.specialTitle}</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
            <li>{fill(p.publication, { paper: publicationName, price: money(prices.publication) })}</li>
            <li>
              {fill(p.dataAnalysis, {
                price: money(prices.dataAnalysis.base),
                pages: DATA_ANALYSIS_INCLUDED_PAGES,
                extra: money(prices.dataAnalysis.extraPerPage),
              })}
            </li>
          </ul>
        </div>
      </section>

      {/* What changes the price */}
      <section className="mt-14" aria-labelledby="price-factors">
        <h2 id="price-factors" className={h2}>
          {p.factorsTitle}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h3 className="font-semibold text-ink">{p.deadlineTitle}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{p.deadlineText}</p>
            <ul className="mt-3 divide-y divide-border text-sm">
              {faster.map((d) => (
                <li key={d.value} className="flex justify-between py-2">
                  <span className="text-ink">{d.label}</span>
                  <span className="tabular-nums text-muted-foreground">+{Math.round((d.factor - 1) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <h3 className="font-semibold text-ink">{p.writerTitle}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{p.writerText}</p>
            <ul className="mt-3 divide-y divide-border text-sm">
              {tiers.map((w) => (
                <li key={w.value} className="flex justify-between py-2">
                  <span className="text-ink">{w.label}</span>
                  <span className="tabular-nums text-muted-foreground">+{Math.round((w.factor - 1) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <h3 className="font-semibold text-ink">{p.spacingTitle}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.spacingText}</p>
          </div>
          <div className={card}>
            <h3 className="font-semibold text-ink">{p.volumeTitle}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {fill(p.volumeText, { a: VOLUME_RULES[2].freePages, b: VOLUME_RULES[1].freePages, c: VOLUME_RULES[0].freePages })}
            </p>
          </div>
        </div>
      </section>

      {/* Examples and what's included */}
      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className={h2}>{p.examplesTitle}</h2>
          <ul className="mt-5 divide-y divide-border rounded-xl border border-border bg-white">
            {p.examples.map((label, i) => (
              <li key={label} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
                <span className="text-ink">{label}</span>
                <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-[#4c1d95]">{money(examples[i])}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={h2}>{p.includedTitle}</h2>
          <ul className="mt-5 space-y-3">
            {p.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ede7fb] text-[#5b21b6]">
                  <Check size={13} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-14" aria-labelledby="price-faq">
        <h2 id="price-faq" className={h2}>
          {p.faqTitle}
        </h2>
        <div className="mt-5 divide-y divide-border rounded-xl border border-border bg-white">
          {faqs.map((f) => (
            <div key={f.question} className="px-5 py-5">
              <h3 className="font-semibold text-ink">{f.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-14 rounded-2xl bg-ink px-6 py-10 text-white sm:px-10">
        <h2 className="font-serif text-2xl font-medium sm:text-3xl">{p.ctaTitle}</h2>
        <p className="mt-2 text-white/75">{p.ctaText}</p>
        <Link
          href={href("/") + "#pricing"}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-6 py-3 font-semibold text-white transition hover:brightness-110"
        >
          {p.cta} <ArrowRight size={17} aria-hidden />
        </Link>
      </section>
    </>
  );
}
