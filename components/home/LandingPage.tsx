import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, Check, ChevronRight, PenLine, Plus, ShieldCheck, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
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
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
      <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

function ServiceCard({ service, current }: { service: Service; current?: boolean }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      aria-current={current ? "page" : undefined}
      className={`ew-lift group flex items-center justify-between gap-3 rounded-lg border bg-white px-4 py-3.5 transition-colors hover:border-ink ${
        current ? "border-gold ring-1 ring-gold" : "border-border"
      }`}
    >
      <span className="font-medium text-ink">{service.name}</span>
      <ArrowRight
        size={16}
        aria-hidden
        className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
      />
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
    ? [...testimonials].sort((a, b) => Number(b.service === service.slug) - Number(a.service === service.slug))
    : testimonials;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-background">
        <div
          className={`${container} grid items-center gap-12 pb-14 pt-3 sm:pb-20 sm:pt-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-6`}
        >
          <div className="ew-fade-up order-1 min-w-0">
            {service ? (
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em]">
                  <li>
                    <Link href="/" className="text-muted-foreground hover:text-ink">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight size={12} className="text-muted-foreground" />
                  </li>
                  <li className="text-gold" aria-current="page">
                    {service.name}
                  </li>
                </ol>
              </nav>
            ) : (
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
            )}
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
            <p className="mt-6 inline-flex max-w-xl items-center gap-3 rounded-xl border border-[#ff6d1b]/30 bg-[#ff6d1b]/[0.08] py-2.5 pl-2.5 pr-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff6d1b] text-white">
                <ShieldCheck size={20} aria-hidden />
              </span>
              <span className="leading-tight">
                <strong className="block text-base font-bold text-ink">100% Human-Written. Guaranteed.</strong>
                <span className="text-sm text-muted-foreground">
                  No AI-generated content — every paper is written by a real expert.
                </span>
              </span>
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={calculator ? `/order?type=${calculator.type}&paper=${calculator.paper}` : "/order"}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
              >
                Start your order <ArrowRight size={16} aria-hidden />
              </Link>
              <a
                href={whatsappUrl("Hi, I'm interested in EduWrites services")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <WhatsAppIcon size={16} /> Message us on WhatsApp
              </a>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-2xl font-medium text-ink tabular-nums">{s.value}</dd>
                  <dd className="text-sm text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div
            id="pricing"
            className="ew-fade-up order-2 mx-auto w-full max-w-sm min-w-0 scroll-mt-24 [animation-delay:0.12s] lg:ml-auto lg:mr-0 lg:mt-10"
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
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} current={s.slug === service?.slug} />
            ))}
            <Link
              href="/order?type=editing"
              className="group flex items-center justify-between gap-3 rounded-lg bg-ink px-4 py-3.5 text-white transition-colors hover:bg-ink-soft"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <PenLine size={16} className="text-gold" aria-hidden /> Editing &amp; proofreading
              </span>
              <ArrowRight
                size={16}
                aria-hidden
                className="shrink-0 text-gold transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 sm:py-24">
        <div className={container}>
          <SectionHeading eyebrow="How it works" title="From brief to finished paper in three steps" />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink pt-5">
                <span className="font-serif text-4xl font-medium leading-none text-gold">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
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
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{g.description}</p>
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
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">Languages</h3>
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

      {/* Writers */}
      <section id="writers" className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-[#ff6d1b]/10 blur-3xl"
        />

        <div className={`${container} relative`}>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">Our top 10 writers</p>
              <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">Meet our top 10 writers</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                Every one holds a PhD and works as an active researcher. Together they cover every major field we write
                in — from computer science, engineering and business to medicine, nursing, law and psychology.
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-5 sm:flex sm:gap-10">
              {writerStats.map((s) => (
                <div key={s.label}>
                  <dd className="font-serif text-3xl font-medium text-gold sm:text-4xl">{s.value}</dd>
                  <dt className="mt-1 text-sm text-white/60">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <ol className="mt-14 grid gap-x-14 md:grid-cols-2">
            {writers.map((w, i) => {
              const initials = w.name
                .replace(/^Dr\.\s*/, "")
                .split(" ")
                .map((p) => p[0])
                .join("");
              return (
                <li key={w.name} className="group flex gap-4 border-t border-white/10 py-7 sm:gap-5">
                  <span className="hidden w-7 shrink-0 pt-1 font-serif text-sm text-white/35 tabular-nums sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative h-14 w-14 shrink-0">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-[#ff6d1b] font-serif text-lg font-medium text-ink transition-transform duration-300 group-hover:scale-105">
                      {initials}
                    </span>
                    <BadgeCheck
                      size={20}
                      className="absolute -bottom-1 -right-1 fill-white text-ink"
                      aria-label="Verified PhD"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-serif text-xl font-medium">{w.name}</h3>
                      <p className="flex items-center gap-1.5 text-sm text-white/70 tabular-nums">
                        <Star size={14} className="fill-[#ff6d1b] text-[#ff6d1b]" aria-hidden />
                        <span className="font-semibold text-white">{w.rating.toFixed(1)}</span>
                        <span aria-hidden>·</span>
                        {w.orders.toLocaleString("en-US")} orders
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-gold">{w.degree}</p>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">{w.bio}</p>
                    <p className="mt-3 text-xs uppercase tracking-wide text-white/40">{w.subjects.join("  ·  ")}</p>
                  </div>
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
                  <Plus
                    size={18}
                    aria-hidden
                    className="shrink-0 text-gold transition-transform group-open:rotate-45"
                  />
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
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">Ready when your deadline is.</h2>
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
