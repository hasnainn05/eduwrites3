"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/components/i18n/I18n";
import { rich } from "@/lib/i18n/format";

/** Split-screen frame shared by the login and signup pages. */
export default function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  const { t, href } = useI18n();
  const a = t.auth;
  return (
    <section className="grid min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-16 xl:px-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -end-8 top-16 h-48 w-48 rounded-full border border-gold/30"
        />

        <div className="relative">
          <Link href={href("/")} className="inline-flex items-center gap-2.5" aria-label={t.nav.homeAria}>
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white">
              <Image src="/logo.webp" alt="" width={32} height={32} />
            </span>
            <span className="font-serif text-2xl font-semibold">EduWrites</span>
          </Link>

          <h2 className="mt-14 max-w-md font-serif text-4xl font-medium leading-tight xl:text-[2.75rem]">
            {rich(a.shellTitle, "text-gold")}
          </h2>

          <ul className="mt-10 space-y-4">
            {a.shellPoints.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/85">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                  <Check size={13} strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative mt-14 border-s-2 border-gold ps-5">
          <blockquote className="font-serif text-lg italic leading-relaxed text-white/90">
            “{a.shellQuote}”
          </blockquote>
          <figcaption className="mt-3 text-sm text-white/60">{a.shellQuoteBy}</figcaption>
        </figure>
      </aside>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">{footer}</div>
        </div>
      </div>
    </section>
  );
}

export const inputClass =
  "w-full rounded-md border border-input bg-white px-3.5 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";

export const labelClass = "mb-1.5 block text-sm font-medium text-ink";

const socialClass =
  "flex w-full items-center justify-center gap-2.5 rounded-md border border-input bg-white px-3 py-3 text-sm font-semibold text-ink transition-colors hover:bg-secondary disabled:opacity-60";

/** "Continue with Google" and "Continue with Facebook", side by side. */
export function SocialButtons({ next, disabled }: { next?: string | null; disabled?: boolean }) {
  const { t } = useI18n();
  const go = (provider: "google" | "facebook") => {
    window.location.href = next ? `/api/auth/${provider}?next=${encodeURIComponent(next)}` : `/api/auth/${provider}`;
  };
  return (
    <div className="grid grid-cols-2 gap-3">
      <button type="button" onClick={() => go("google")} disabled={disabled} aria-label={t.auth.google} title={t.auth.google} className={socialClass}>
      <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden>
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
        Google
      </button>
      <button
        type="button"
        onClick={() => go("facebook")}
        disabled={disabled}
        aria-label={t.auth.facebook}
        title={t.auth.facebook}
        className={socialClass}
      >
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#1877F2"
            d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07"
          />
        </svg>
        Facebook
      </button>
    </div>
  );
}

export function OrDivider() {
  const { t } = useI18n();
  return (
    <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-wide text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      {t.auth.or}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

/** Only allow same-site paths as a post-login destination. */
export function safeNext(): string | null {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null;
}
