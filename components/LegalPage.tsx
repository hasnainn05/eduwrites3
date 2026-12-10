"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";
import { useI18n } from "@/components/i18n/I18n";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/**
 * Shared layout for the Terms and Privacy pages. The legal text itself is
 * English (the official version); other languages show a note saying so.
 */
export default function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  const { t, lang, href } = useI18n();
  const l = t.legal;
  return (
    <div className="mx-auto max-w-5xl pb-8" lang="en">
      {lang !== "en" && (
        <p
          lang={lang}
          className="mb-8 rounded-lg border border-gold/40 bg-gold-soft px-4 py-3 text-sm text-ink"
        >
          {l.englishOnly}
        </p>
      )}
      <header className="border-b border-border pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-ink sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground" lang={lang}>
          {l.updated} {updated}
        </p>
        <div className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label={l.onThisPage} className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground" lang={lang}>
              {l.onThisPage}
            </p>
            <ol className="mt-3 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground hover:text-ink">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="font-serif text-2xl font-medium text-ink">
                {i + 1}. {s.title}
              </h2>
              <div className="legal-body mt-3 space-y-3 leading-relaxed text-foreground/85">{s.body}</div>
            </section>
          ))}

          <section className="rounded-xl border border-border bg-secondary/60 p-6" lang={lang}>
            <h2 className="font-serif text-xl font-medium text-ink">{l.questions}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{l.questionsText}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappUrl(t.common.whatsappQuestion)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1fb857]"
              >
                <WhatsAppIcon size={16} className="!text-white" /> WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <a
                href="mailto:info@eduwrites.com"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
              >
                <Mail size={16} /> info@eduwrites.com
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              {l.seeAlso}{" "}
              <Link href={href("/terms")} className="underline underline-offset-2 hover:text-ink">
                {t.footer.terms}
              </Link>{" "}
              {t.auth.agreeAnd}{" "}
              <Link href={href("/privacy")} className="underline underline-offset-2 hover:text-ink">
                {t.footer.privacy}
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

/** Bulleted list styled for legal pages. */
export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-5 [&>li]:list-disc [&>li]:marker:text-gold">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}
