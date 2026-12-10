import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import SchemaScript from "@/components/SchemaScript";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";
import { faqSchema } from "@/lib/schema";
import { localePath } from "@/lib/i18n/config";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/contact", t.contact.metaTitle, t.contact.metaDescription);
}

export default async function Contact({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  const c = t.contact;
  const chat = whatsappUrl(t.common.whatsappQuestion);
  const methods = [
    { icon: <WhatsAppIcon size={20} />, title: "WhatsApp", detail: WHATSAPP_DISPLAY, note: c.whatsappNote, href: chat },
    {
      icon: <Mail size={20} aria-hidden />,
      title: c.email,
      detail: "info@eduwrites.com",
      note: c.emailNote,
      href: "mailto:info@eduwrites.com",
    },
  ];

  return (
    <>
      <SchemaScript schema={faqSchema(c.faqs)} />

      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-9 sm:px-6 md:pb-20 md:pt-12 lg:grid-cols-[1fr_1.25fr] lg:px-8">
          {/* Intro + channels */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{c.eyebrow}</p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">{c.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{c.intro}</p>

            <ul className="mt-10 space-y-3">
              {methods.map((m) => (
                <li key={m.title}>
                  <a
                    href={m.href}
                    target={m.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-white"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-border">
                      {m.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">{m.title}</span>
                      <span className="block truncate font-semibold text-ink">{m.detail}</span>
                      <span className="block text-xs text-muted-foreground">{m.note}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock size={16} className="text-gold" aria-hidden />
              {c.hours}
            </p>
          </div>

          {/* WhatsApp live chat */}
          <div className="self-start rounded-lg border border-border bg-white p-6 shadow-[0_18px_40px_-16px_rgba(19,37,74,0.2)] sm:p-9">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]">
              <WhatsAppIcon size={30} className="!text-white" />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-medium text-ink sm:text-3xl">{c.chatTitle}</h2>
            <p className="mt-2 text-muted-foreground">{c.chatText}</p>
            <a
              href={chat}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#1fb857]"
            >
              <WhatsAppIcon size={20} className="!text-white" /> {c.chatButton}
            </a>
            <p className="mt-3 text-center text-sm text-muted-foreground">{WHATSAPP_DISPLAY}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-medium text-ink sm:text-4xl">{c.faqTitle}</h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {c.faqs.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="text-xl leading-none text-gold transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href={localePath(lang, "/order")}
            className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-bold text-ink hover:bg-gold/90"
          >
            {c.cta} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
