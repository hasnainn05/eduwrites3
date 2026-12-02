import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Plus, Star } from "lucide-react";
import SchemaScript from "@/components/SchemaScript";
import { WhatsAppButton } from "@/components/WhatsAppIcon";
import PriceCalculator from "@/components/home/PriceCalculator";
import PricingPlans from "@/components/home/PricingPlans";
import { faqSchema } from "@/lib/schema";
import {
  citationStyles,
  faqs,
  fields,
  guarantees,
  homeServices,
  languages,
  levels,
  stats,
  steps,
  testimonials,
} from "@/lib/homeContent";

export const metadata: Metadata = {
  title:
    "Academic Writing Services | EduWrites - Essays, Theses, Dissertations",
  description:
    "Essays, research papers, theses and dissertations written by subject specialists with master's and PhD degrees. Original, properly cited, delivered on time, with unlimited revisions.",
  alternates: { canonical: "https://eduwrites.com" },
};

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {intro}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SchemaScript schema={faqSchema(faqs)} />

      {/* Hero */}
      <section className="border-b border-border bg-background">
        <div
          className={`${container} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24`}
        >
          <div className="min-w-0">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Academic writing by subject specialists
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              Research-grade writing,{" "}
              <em className="text-ink-soft">
                by people who&apos;ve earned the degree.
              </em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Essays, research papers, theses and dissertations written by
              writers with master&apos;s and PhD degrees in your field. Every
              paper is original, cited in your style, and revised until
              it&apos;s right.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
              >
                Start your order <ArrowRight size={16} aria-hidden />
              </Link>
              <WhatsAppButton
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                iconSize={16}
              >
                Message us on WhatsApp
              </WhatsAppButton>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-2xl font-medium text-ink tabular-nums">
                    {s.value}
                  </dd>
                  <dd className="text-sm text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <PriceCalculator />
          </div>
        </div>
      </section>

      {/* Citation styles strip */}
      <section aria-label="Citation styles we write in" className="bg-white">
        <div
          className={`${container} flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-5 text-sm text-muted-foreground`}
        >
          <span className="font-semibold text-ink">Every citation style:</span>
          {citationStyles.map((style) => (
            <span key={style} className="font-serif text-base text-ink/80">
              {style}
            </span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-y border-border bg-secondary py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="What we write"
            title="Support for every kind of academic paper"
            intro="Each order goes to a writer who has studied your subject at your level or above."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col rounded-lg border border-border bg-white p-6 transition-shadow hover:shadow-[0_12px_30px_-12px_rgba(19,37,74,0.25)]"
              >
                <h3 className="font-serif text-xl font-medium text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-gold">{service.from}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-ink">
                    Learn more
                    <ArrowRight
                      size={15}
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="How it works"
            title="From brief to finished paper in three steps"
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink pt-5">
                <span className="font-serif text-4xl font-medium leading-none text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-border bg-secondary py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Pricing"
            title="Clear packages, no hidden fees"
            intro="Every package includes unlimited revisions. Need something different? Use the calculator above or request a custom quote."
            center
          />
          <div className="mt-10">
            <PricingPlans />
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section id="guarantees" className="py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
          <SectionHeading
            eyebrow="Why EduWrites"
            title="What we promise on every order"
            intro="Over a decade of academic writing has taught us what students need: expertise they can trust, and a service that keeps its word."
          />
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {guarantees.map((g) => (
              <div key={g.title} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-ink">
                  <Check size={14} aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{g.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {g.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="subjects" className="border-y border-border bg-secondary py-16 sm:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Expertise"
            title="Every level, every discipline"
            intro="From a high-school essay to a doctoral dissertation, there is a writer on our team who has done the same work."
          />

          <div className="mt-12 overflow-x-auto rounded-lg border border-border bg-white">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">Academic levels we support</caption>
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                  <th scope="col" className="px-5 py-3 font-semibold">Level</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Typical work</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((l) => (
                  <tr key={l.level} className="border-b border-border last:border-0">
                    <th scope="row" className="px-5 py-3.5 font-serif text-base font-medium text-ink">
                      {l.level}
                    </th>
                    <td className="px-5 py-3.5 text-muted-foreground">{l.work}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                Fields of study
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {fields.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-foreground"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Don&apos;t see your field?{" "}
                <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
                  Ask us
                </Link>
                . We very likely cover it.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                Languages
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {languages.map((l) => (
                  <li
                    key={l}
                    className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-foreground"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-16 sm:py-24">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Reviews" title="What students say about us" />
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-ink">4.9 / 5</span> from
                15,000+ reviews
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-lg border border-border bg-white p-7"
              >
                <blockquote className="font-serif text-xl italic leading-snug text-ink">
                  &ldquo;{t.content}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm text-muted-foreground">
                  <span className="font-semibold text-ink">{t.name}</span> ·{" "}
                  {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border bg-secondary py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <SectionHeading
              eyebrow="Questions"
              title="Frequently asked questions"
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Something else on your mind?{" "}
              <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
                Contact our support team
              </Link>
              .
            </p>
          </div>
          <div className="divide-y divide-border rounded-lg border border-border bg-white">
            {faqs.map((faq) => (
              <details key={faq.question} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    size={18}
                    aria-hidden
                    className="shrink-0 text-gold transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink text-white">
        <div
          className={`${container} flex flex-col items-start justify-between gap-8 py-14 sm:py-16 md:flex-row md:items-center`}
        >
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">
              Ready when your deadline is.
            </h2>
            <p className="mt-3 text-white/75">
              Tell us what you need and get matched with a writer in your field
              today.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/order"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold/90"
            >
              Start your order <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Talk to us first
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
