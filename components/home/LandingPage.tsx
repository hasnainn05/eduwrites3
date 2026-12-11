import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, Check, ChevronRight, PenLine, Plus, ShieldCheck, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import AcademicArt, { HeroWaves } from "@/components/home/AcademicArt";
import PriceCalculator from "@/components/home/PriceCalculator";
import ReviewsGrid from "@/components/home/ReviewsGrid";
import type { OrderType } from "@/lib/orderPricing";
import { SERVICES, type Service } from "@/lib/services";
import { citationStyles, testimonials, writers } from "@/lib/homeContent";
import { localePath, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/format";
import type { Dict } from "@/lib/i18n/dictionaries/en";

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

function ServiceCard({ service, name, href, current }: { service: Service; name: string; href: string; current?: boolean }) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`ew-lift group flex items-center justify-between gap-3 rounded-lg border bg-white px-4 py-3.5 transition-colors hover:border-ink ${
        current ? "border-gold ring-1 ring-gold" : "border-border"
      }`}
    >
      <span className="font-medium text-ink">{name}</span>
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
  lang,
  t,
  eyebrow,
  title,
  intro,
  calculator,
  service,
  detail,
}: {
  lang: Locale;
  t: Dict;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  calculator?: { type: OrderType; paper: string };
  /** Set on service pages: adds a breadcrumb and related services. */
  service?: Service;
  /** Service pages: a summary, what's included and questions about this service. */
  detail?: Dict["serviceContent"][string];
}) {
  const h = t.home;
  const href = (path: string) => localePath(lang, path);
  // Names, ratings and order counts are the same in every language; the
  // words come from the translation.
  const allReviews = testimonials.map((r, i) => ({ ...r, ...h.reviews[i] }));
  // Reviews about this service first.
  const reviews = service
    ? [...allReviews].sort((a, b) => Number(b.service === service.slug) - Number(a.service === service.slug))
    : allReviews;
  const faqs = detail ? [...detail.faqs, ...h.faqs] : h.faqs;

  return (
    <>
      {/* Hero */}
      <section
        className="relative -mt-[76px] overflow-hidden pt-[76px] text-white sm:-mt-[84px] sm:pt-[84px]"
        style={{
          background:
            "radial-gradient(60% 70% at 85% 30%, rgba(196,181,253,.55), transparent 60%), radial-gradient(40% 60% at 60% 60%, rgba(124,58,237,.35), transparent 70%), linear-gradient(100deg, #160f3a 0%, #22185a 40%, #3a2a8f 65%, #7b63e0 85%, #c9bcff 100%)",
        }}
      >
        <HeroWaves className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] [&>svg]:h-full [&>svg]:w-full" />
        <div
          className={`${container} relative grid items-center gap-12 pb-14 pt-6 sm:pb-20 sm:pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-10`}
        >
          <div className="ew-fade-up order-1 min-w-0">
            {service ? (
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em]">
                  <li>
                    <Link href={href("/")} className="text-white/70 hover:text-white">
                      {h.breadcrumbHome}
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight size={12} className="text-white/60" />
                  </li>
                  <li className="text-[#f0c979]" aria-current="page">
                    {t.services[service.slug].name}
                  </li>
                </ol>
              </nav>
            ) : null}
            <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem] [&_em]:bg-gradient-to-r [&_em]:from-[#f7d796] [&_em]:to-[#e7b05a] [&_em]:bg-clip-text [&_em]:text-transparent [&_i]:bg-gradient-to-r [&_i]:from-[#f7d796] [&_i]:to-[#e7b05a] [&_i]:bg-clip-text [&_i]:text-transparent [&_span]:bg-gradient-to-r [&_span]:from-[#f7d796] [&_span]:to-[#e7b05a] [&_span]:bg-clip-text [&_span]:text-transparent">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#e4e0f5]">{intro}</p>
            <p
              title={h.humanText}
              className="mt-5 inline-flex max-w-xl items-center gap-3 rounded-[14px] border-[1.5px] border-[#f0c478]/70 bg-white/[0.04] py-2 pl-2 pr-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#f7d796] to-[#d99a3e] text-[#2a1a55]">
                <ShieldCheck size={18} aria-hidden />
              </span>
              <strong className="text-base font-bold text-white sm:text-[17px]">{h.humanTitle}</strong>
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={href(calculator ? `/order?type=${calculator.type}&paper=${calculator.paper}` : "/order")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f7d796] to-[#e7b05a] px-7 py-3.5 text-[15px] font-bold text-[#1f1650] shadow-[0_10px_30px_-10px_rgba(231,176,90,0.7)] transition hover:brightness-105"
              >
                {h.startOrder} <ArrowRight size={16} aria-hidden />
              </Link>
              <a
                href={whatsappUrl(h.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/70 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                <WhatsAppIcon size={16} /> {h.whatsappCta}
              </a>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 sm:gap-x-0">
              {h.stats.map((s) => (
                <div key={s.label} className="sm:border-l sm:border-white/25 sm:px-8 sm:first:border-0 sm:first:pl-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-2xl font-medium text-white tabular-nums">{s.value}</dd>
                  <dd className="text-sm text-[#d6d0ee]">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div
            id="pricing"
            className="ew-fade-up relative isolate order-2 mx-auto w-full max-w-sm min-w-0 scroll-mt-24 [animation-delay:0.12s] lg:ml-auto lg:mr-0 lg:mt-10"
          >
            <AcademicArt className="pointer-events-none absolute -bottom-7 -left-[205px] -z-10 hidden w-[290px] xl:block 2xl:-left-[250px] 2xl:w-[340px] [&>svg]:h-auto [&>svg]:w-full" />
            <PriceCalculator
              key={service?.slug ?? "home"}
              defaultType={calculator?.type}
              defaultPaper={calculator?.paper}
            />
          </div>
        </div>
      </section>

      {/* Citation styles strip */}
      <section aria-label={h.citationAria} className="bg-white">
        <div
          className={`${container} flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-5 text-sm text-muted-foreground`}
        >
          <span className="font-semibold text-ink">{h.citationLabel}</span>
          {citationStyles.map((style) => (
            <span key={style} className="font-serif text-base text-ink/80">
              {style}
            </span>
          ))}
        </div>
      </section>

      {/* About this service: answer first, for readers, search engines and AI assistants */}
      {detail && service && (
        <section id="about-service" className="border-t border-border py-16 sm:py-20">
          <div className={`${container} grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16`}>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">{t.servicePage.eyebrow}</p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">{detail.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{detail.summary}</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6">
              <h3 className="font-semibold text-ink">{t.servicePage.includesTitle}</h3>
              <ul className="mt-4 space-y-3">
                {detail.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-soft text-ink">
                      <Check size={12} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section id="services" className="border-y border-border bg-secondary py-16 sm:py-24">
        <div className={container}>
          <SectionHeading eyebrow={h.servicesEyebrow} title={h.servicesTitle} intro={h.servicesIntro} />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <ServiceCard
                key={s.slug}
                service={s}
                name={t.services[s.slug].name}
                href={href(`/services/${s.slug}`)}
                current={s.slug === service?.slug}
              />
            ))}
            <Link
              href={href("/order?type=editing")}
              className="group flex items-center justify-between gap-3 rounded-lg bg-ink px-4 py-3.5 text-white transition-colors hover:bg-ink-soft"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <PenLine size={16} className="text-gold" aria-hidden /> {h.editingCard}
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
          <SectionHeading eyebrow={h.howEyebrow} title={h.howTitle} />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {h.steps.map((step, i) => (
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
          <SectionHeading eyebrow={h.whyEyebrow} title={h.whyTitle} intro={h.whyIntro} />
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {h.guarantees.map((g) => (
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
          <SectionHeading eyebrow={h.expertiseEyebrow} title={h.expertiseTitle} intro={h.expertiseIntro} />

          <div className="mt-12">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink">{h.levelsTitle}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {h.levels.map((l) => (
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
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">{h.fieldsTitle}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {h.fields.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-foreground"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                {h.fieldMissing}{" "}
                <Link href={href("/contact")} className="font-semibold text-ink underline underline-offset-4">
                  {h.fieldMissingLink}
                </Link>
                . {h.fieldMissingAfter}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">{h.languagesTitle}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {h.languages.map((l) => (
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
          className="pointer-events-none absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-[#a78bfa]/20 blur-3xl"
        />

        <div className={`${container} relative`}>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">{h.writersEyebrow}</p>
              <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">{h.writersTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">{h.writersIntro}</p>
            </div>
            <dl className="grid grid-cols-3 gap-5 sm:flex sm:gap-10">
              {h.writerStats.map((s) => (
                <div key={s.label}>
                  <dd className="font-serif text-3xl font-medium text-gold sm:text-4xl">{s.value}</dd>
                  <dt className="mt-1 text-sm text-white/60">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <ol className="mt-14 grid gap-x-14 md:grid-cols-2">
            {writers.map((base, i) => {
              const w = { ...base, ...h.writers[i] };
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
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#f7d796] to-[#a78bfa] font-serif text-lg font-medium text-ink transition-transform duration-300 group-hover:scale-105">
                      {initials}
                    </span>
                    <BadgeCheck
                      size={20}
                      className="absolute -bottom-1 -right-1 fill-white text-ink"
                      aria-label={h.verifiedPhd}
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-serif text-xl font-medium">{w.name}</h3>
                      <p className="flex items-center gap-1.5 text-sm text-white/70 tabular-nums">
                        <Star size={14} className="fill-[#f0b544] text-[#f0b544]" aria-hidden />
                        <span className="font-semibold text-white">{w.rating.toFixed(1)}</span>
                        <span aria-hidden>·</span>
                        {fill(h.ordersCount, { n: w.orders.toLocaleString(lang) })}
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
            <SectionHeading eyebrow={h.reviewsEyebrow} title={h.reviewsTitle} />
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-ink">4.9 / 5</span> {h.ratingFrom}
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
            <SectionHeading
              eyebrow={detail && service ? fill(t.servicePage.faqEyebrow, { name: t.services[service.slug].name }) : h.faqEyebrow}
              title={h.faqTitle}
            />
            <p className="mt-4 text-sm text-muted-foreground">
              {h.faqMore}{" "}
              <Link href={href("/contact")} className="font-semibold text-ink underline underline-offset-4">
                {h.faqContact}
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
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">{h.ctaTitle}</h2>
            <p className="mt-3 text-white/75">{h.ctaText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={href("/order")}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold/90"
            >
              {h.startOrder} <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href={href("/contact")}
              className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {h.ctaTalk}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
