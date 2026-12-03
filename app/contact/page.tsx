import Link from "next/link";
import { ArrowRight, Clock, Mail, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { faqSchema } from "@/lib/schema";

const methods = [
  {
    icon: <WhatsAppIcon size={20} />,
    title: "WhatsApp",
    detail: "+1 365 829 1551",
    note: "Fastest for quick questions",
    href: "https://wa.me/13658291551",
  },
  {
    icon: <Mail size={20} aria-hidden />,
    title: "Email",
    detail: "info@eduwrites.com",
    note: "Best for files and detailed briefs",
    href: "mailto:info@eduwrites.com",
  },
  {
    icon: <MessageSquare size={20} aria-hidden />,
    title: "Live chat",
    detail: "Bottom-right of any page",
    note: "Talk to support in real time",
  },
];

const faqs = [
  {
    question: "How quickly will you reply?",
    answer:
      "WhatsApp and live chat are usually answered within minutes. Emails and contact-form messages get a reply within a few hours, at any time of day.",
  },
  {
    question: "Can I talk to my writer directly?",
    answer:
      "Yes. Once your order is assigned you can message your writer to add notes, share files or ask for changes.",
  },
  {
    question: "Can I get a quote before ordering?",
    answer:
      "Use the price calculator for an instant estimate, or send us your brief and we'll confirm the exact price before you pay.",
  },
  {
    question: "What if I'm not happy with my paper?",
    answer:
      "Revisions are free until the paper matches your original instructions. Just tell us what needs to change.",
  },
];

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-9 sm:px-6 md:pb-20 md:pt-12 lg:grid-cols-[1fr_1.25fr] lg:px-8">
          {/* Intro + channels */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Contact us</p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
              Questions? We're here, day and night.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Ask about a deadline, a price or an order in progress. A real
              person from our support team will answer.
            </p>

            <ul className="mt-10 space-y-3">
              {methods.map((m) => {
                const body = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-border">
                      {m.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">{m.title}</span>
                      <span className="block truncate font-semibold text-ink">{m.detail}</span>
                      <span className="block text-xs text-muted-foreground">{m.note}</span>
                    </span>
                  </>
                );
                return (
                  <li key={m.title}>
                    {m.href ? (
                      <a
                        href={m.href}
                        target={m.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-white"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-3">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock size={16} className="text-gold" aria-hidden />
              Support is open 24 hours a day, 7 days a week.
            </p>
          </div>

          {/* Form */}
          <div className="rounded-lg border border-border bg-white p-6 shadow-[0_18px_40px_-16px_rgba(19,37,74,0.2)] sm:p-9">
            <h2 className="font-serif text-2xl font-medium text-ink">Send us a message</h2>
            <p className="mt-1 mb-7 text-sm text-muted-foreground">
              We'll reply to the email you give us.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-medium text-ink sm:text-4xl">Common questions</h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="text-xl leading-none text-gold transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-bold text-ink hover:bg-gold/90"
          >
            Get a price for your paper <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
