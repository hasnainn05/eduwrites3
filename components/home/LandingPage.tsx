import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, Check, ChevronRight, PenLine, Plus, Star } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppIcon";
import PriceCalculator from "@/components/home/PriceCalculator";
import ReviewsGrid from "@/components/home/ReviewsGrid";
import type { OrderType } from "@/lib/orderPricing";
import { SERVICES, type Service } from "@/lib/services";
import {
  citationStyles,
  faqs,
  fields,
  guarantees,
  languages,
  levels,
  stats,
  steps,
  testimonials,
  writerStats,
  writers,
} from "@/lib/homeContent";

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

function ServiceCard({ service, current }: { service: Service; current?: boolean }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      aria-current={current ? "page" : undefined}
      className={`group flex flex-col rounded-lg border bg-white p-6 transition-shadow hover:shadow-[0_12px_30px_-12px_rgba(19,37,74,0.25)] ${
        current ? "border-gold ring-1 ring-gold" : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-xl font-medium text-ink">{service.name}</h3>
        {current && (
          <span className="shrink-0 rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-ink">
            You&apos;re here
          </span>
        )}
      </div>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {service.intro}
      </p>
      <span className="mt-5 inline-flex items-center justify-end gap-1 self-end text-sm font-semibold text-ink">
        Learn more
        <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/**
 * The full marketing page. The home page renders it with the general hero;
 * each service page renders it with its own heading, intro and calculator
 * preset, and everything below the hero stays the same.
 */
export default function LandingPage({
  eyebrow,
  title,
  intro,
  calculator,
  service,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  calculator?: { type: OrderType; paper: string };
  /** Set on service pages: adds a breadcrumb and related services. */
  service?: Service;
}) {
  // Reviews about this service first.
  const reviews = service
    ? [...testimonials].sort(
        (a, b) => Number(b.service === service.slug) - Number(a.service === service.slug),
      )
    : testimonials;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-background">
        <div
          className={`${container} grid items-center gap-12 pb-14 pt-3 sm:pb-20 sm:pt-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-6`}
        >
          <div className="order-2 min-w-0 lg:order-1">
            {service ? (
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em]">
                  <li>
                    <Link href="/" className="text-muted-foreground hover:text-ink">Home</Link>
                  </li>
                  <li aria-hidden><ChevronRight size={12} className="text-muted-foreground" /></li>
                  <li className="text-gold" aria-current="page">{service.name}</li>
                </ol>
              </nav>
            ) : (
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-gold">
                {eyebrow}
              </p>
            )}
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={
                  calculator
                    ? `/order?type=${calculator.type}&paper=${calculator.paper}`
                    : "/order"
                }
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
          <div
            id="pricing"
            className="order-1 mx-auto w-full max-w-sm min-w-0 scroll-mt-24 lg:order-2 lg:ml-auto lg:mr-0"
          >
            <PriceCalculator
              key={service?.slug ?? "home"}
              defaultType={calculator?.type}
              defaultPaper={calculator?.paper}
            />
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
            eyebrow="Our services"
            title="Support for every kind of academic paper"
            intro="Each order goes to a writer who has studied your subject at your level or above. Thesis and dissertation orders can be the full document or any single chapter."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} current={s.slug === service?.slug} />
            ))}
            <Link
              href="/order?type=editing"
              className="group flex flex-col rounded-lg bg-ink p-6 text-white transition-colors hover:bg-ink-soft"
            >
              <PenLine size={22} className="text-gold" aria-hidden />
              <h3 className="mt-3 font-serif text-xl font-medium">Editing &amp; proofreading</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/75">
                Already written it? Our editors polish any of the papers above for grammar, clarity and referencing.
              </p>
              <span className="mt-5 inline-flex items-center justify-end gap-1 self-end text-sm font-semibold text-gold">
                Get it edited
                <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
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
                <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Guarantees */}
      <section id="guarantees" className="py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
          <SectionHeading
            eyebrow="Why EduWrites"
            title="What we promise on every order"
            intro="Expertise you can trust, and a service that keeps its word."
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

          <div className="mt-12">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Academic levels</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {levels.map((l) => (
                <li
                  key={l}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-white px-4 py-3.5 font-serif text-base font-medium text-ink"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-ink">
                    <Check size={14} aria-hidden />
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Fields of study</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {fields.map((f) => (
                  <li key={f} className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-foreground">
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
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Languages</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {languages.map((l) => (
                  <li key={l} className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-foreground">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Writers */}
      <section id="writers" className="bg-white py-16 sm:py-24">
        <div className={container}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our top 10 writers"
              title="Meet our top 10 writers"
              intro="Our top 10 writers all hold a PhD and work as active researchers in their field. Together they cover every subject we write in — from computer science and engineering to nursing, law, psychology and literature."
            />
            <dl className="grid shrink-0 grid-cols-3 divide-x divide-border rounded-xl border border-border bg-secondary/60">
              {writerStats.map((s) => (
                <div key={s.label} className="px-3 py-4 text-center sm:px-6">
                  <dd className="font-serif text-2xl font-medium text-ink sm:text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-xs leading-tight text-muted-foreground sm:whitespace-nowrap">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <ol className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
            {writers.map((w, i) => {
              const initials = w.name
                .replace(/^Dr\.\s*/, "")
                .split(" ")
                .map((p) => p[0])
                .join("");
              return (
                <li
                  key={w.name}
                  className="group relative flex w-[72%] shrink-0 snap-start flex-col rounded-2xl border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_20px_40px_-20px_rgba(19,37,74,0.35)] sm:w-auto"
                >
                  <span className="absolute right-4 top-4 font-serif text-sm font-medium text-muted-foreground/70 tabular-nums">
                    #{String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative w-fit">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-ink to-ink-soft font-serif text-lg font-medium tracking-wide text-gold ring-4 ring-gold-soft">
                      {initials}
                    </span>
                    <span
                      className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white"
                      title="Verified PhD"
                    >
                      <BadgeCheck size={18} className="fill-[#ff6d1b] text-white" aria-hidden />
                    </span>
                  </div>

                  <h3 className="mt-4 font-semibold leading-snug text-ink">{w.name}</h3>
                  <p className="mt-0.5 min-h-[2.5rem] text-sm leading-5 text-muted-foreground">{w.degree}</p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-secondary/70 px-2.5 py-2">
                      <p className="flex items-center gap-1 text-sm font-semibold text-ink tabular-nums">
                        <Star size={13} className="fill-[#ff6d1b] text-[#ff6d1b]" aria-hidden />
                        {w.rating.toFixed(1)}
                      </p>
                      <p className="text-[11px] text-muted-foreground">Rating</p>
                    </div>
                    <div className="rounded-lg bg-secondary/70 px-2.5 py-2">
                      <p className="text-sm font-semibold text-ink tabular-nums">
                        {w.orders.toLocaleString("en-US")}
                      </p>
                      <p className="text-[11px] text-muted-foreground">Orders</p>
                    </div>
                  </div>

                  <p className="mt-4 border-t border-border pt-3.5 text-xs leading-relaxed text-muted-foreground">
                    {w.subjects.join(" · ")}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Reviews */}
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
                <span className="font-semibold text-ink">4.9 / 5</span> from 15,000+ reviews
              </p>
            </div>
          </div>
          <ReviewsGrid reviews={reviews} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border bg-secondary py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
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
                  <Plus size={18} aria-hidden className="shrink-0 text-gold transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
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
              Tell us what you need and get matched with a writer in your field today.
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
