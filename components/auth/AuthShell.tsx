import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

const points = [
  "Writers with a master's or PhD in your field",
  "Written from scratch, checked for plagiarism",
  "Free revisions until it matches your brief",
  "Private and confidential, always",
];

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
  return (
    <section className="grid min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-16 xl:px-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 top-16 h-48 w-48 rounded-full border border-gold/30"
        />

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="EduWrites home">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white">
              <Image src="/logo.webp" alt="" width={32} height={32} />
            </span>
            <span className="font-serif text-2xl font-semibold">EduWrites</span>
          </Link>

          <h2 className="mt-14 max-w-md font-serif text-4xl font-medium leading-tight xl:text-[2.75rem]">
            Your coursework, in the hands of people who have{" "}
            <em className="text-gold">done it before.</em>
          </h2>

          <ul className="mt-10 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/85">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                  <Check size={13} strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative mt-14 border-l-2 border-gold pl-5">
          <blockquote className="font-serif text-lg italic leading-relaxed text-white/90">
            “My writer clearly knew my field. Working on the research paper
            felt like collaborating with a colleague.”
          </blockquote>
          <figcaption className="mt-3 text-sm text-white/60">
            David K., PhD researcher
          </figcaption>
        </figure>
      </aside>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
            {footer}
          </div>
        </div>
      </div>
    </section>
  );
}

export const inputClass =
  "w-full rounded-md border border-input bg-white px-3.5 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";

export const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export function GoogleButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-3 rounded-md border border-input bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-secondary disabled:opacity-60"
    >
      <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden>
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
      Continue with Google
    </button>
  );
}

/** "Continue with Apple" — black, per Apple's sign-in button guidelines. */
export function AppleButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-3 rounded-md bg-black px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85 disabled:opacity-60"
    >
      <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M16.37 12.55c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.65zM14.1 5.8c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28z" />
      </svg>
      Continue with Apple
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-wide text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      or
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
