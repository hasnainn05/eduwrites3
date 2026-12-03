import Link from "next/link";
import { ArrowRight, BookOpenCheck, FileSearch, GraduationCap, ShieldCheck, UserCheck } from "lucide-react";
import { stats, guarantees } from "@/lib/homeContent";

const values = [
  {
    title: "Subject first",
    description:
      "A nursing case study goes to a nurse, an econometrics paper to an economist. Writers only take work in the field they studied.",
  },
  {
    title: "Honest about scope",
    description:
      "If a deadline or brief isn't realistic, we tell you before you pay rather than delivering something rushed.",
  },
  {
    title: "Original, every time",
    description:
      "Every paper is written from scratch for your brief and checked for plagiarism before it reaches you.",
  },
  {
    title: "Your privacy",
    description:
      "We never share your name, university or paper. Writers see the brief, not who you are.",
  },
];

const vetting = [
  {
    icon: GraduationCap,
    title: "Degree check",
    description: "Every writer holds a master's or PhD in the field they write for.",
  },
  {
    icon: FileSearch,
    title: "Writing test",
    description: "A timed paper in their own field, graded by a senior editor for argument, sources and style.",
  },
  {
    icon: BookOpenCheck,
    title: "Citation test",
    description: "APA, MLA, Harvard and Chicago, because a strong paper with sloppy references still loses marks.",
  },
  {
    icon: UserCheck,
    title: "Ongoing review",
    description: "Ratings and editor spot-checks on every order. Writers who slip stop receiving work.",
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-9 sm:px-6 md:pb-24 md:pt-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">About EduWrites</p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Academic help, run by <em className="text-ink-soft">academics.</em>
            </h1>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            EduWrites connects students with writers and editors who hold
            advanced degrees in the subjects they write about. Every
            order is matched to a specialist, checked before delivery and
            revised free until it fits your brief.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <dl className="grid -translate-y-1/2 grid-cols-1 divide-y divide-border rounded-lg border border-border bg-white shadow-[0_18px_40px_-16px_rgba(19,37,74,0.2)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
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
            <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">What we're here to do</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Our mission is simple: give every student access to the kind of
              careful, expert feedback and writing support that usually only
              comes from a good supervisor. That means papers built on real
              sources, written to your rubric, and delivered when you need them.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We work with high school, undergraduate, master's and PhD
              students across business, healthcare, law, engineering, the
              sciences and the humanities.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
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
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Our writers</p>
            <h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl">
              Every writer is vetted before they see an order.
            </h2>
            <p className="mt-4 text-white/70">
              Here is what a writer goes through before joining EduWrites, and what keeps them here.
            </p>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vetting.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-white/15 p-6">
                <div className="flex items-center justify-between">
                  <step.icon size={22} className="text-gold" aria-hidden />
                  <span className="font-serif text-sm text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Promises */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-gold" aria-hidden />
          <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">What every order includes</h2>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {guarantees.map((g) => (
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
            <h2 className="font-serif text-3xl font-medium text-ink">Ready when your deadline is.</h2>
            <p className="mt-2 text-muted-foreground">Get a price in seconds. No payment until we've reviewed your brief.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-ink-soft"
            >
              Start an order <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-ink px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
