"use client";

import { openCookieSettings } from "@/components/CookieConsent";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SERVICES } from "@/lib/services";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";
import { useI18n } from "@/components/i18n/I18n";
import { LanguageList } from "@/components/LanguageSwitcher";
import { splitLocale } from "@/lib/i18n/config";

export default function Footer() {
  const pathname = usePathname() || "/";
  const { t, href } = useI18n();
  if (splitLocale(pathname).path.startsWith("/profile")) return null;

  const f = t.footer;
  const company = [
    { label: f.about, href: href("/about") },
    { label: f.pricing, href: href("/") + "#pricing" },
    { label: t.nav.howItWorks, href: href("/") + "#how-it-works" },
    { label: t.nav.blog, href: href("/blog") },
    { label: t.nav.contact, href: href("/contact") },
  ];
  const legal = [
    { label: f.privacy, href: href("/privacy") },
    { label: f.terms, href: href("/terms") },
  ];

  const linkClass = "text-sm text-white/70 transition-colors hover:text-white";
  const headingClass = "mb-4 text-xs font-bold uppercase tracking-[0.14em] text-gold";

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href={href("/")} className="flex items-center gap-2.5" aria-label={t.nav.homeAria}>
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white">
                <Image src="/logo.webp" alt="" width={30} height={30} />
              </span>
              <span className="font-serif text-2xl font-semibold">EduWrites</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {f.tagline}
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Mail size={15} aria-hidden className="text-gold" />
                <a href="mailto:info@eduwrites.com" className="hover:text-white">
                  info@eduwrites.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <WhatsAppIcon size={15} />
                <a
                  href={whatsappUrl(t.common.whatsappQuestion)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className={headingClass}>{t.nav.services}</p>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={href(`/services/${s.slug}`)} className={linkClass}>
                    {t.services[s.slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={headingClass}>{f.moreServices}</p>
            <ul className="space-y-2.5">
              {SERVICES.slice(6).map((s) => (
                <li key={s.slug}>
                  <Link href={href(`/services/${s.slug}`)} className={linkClass}>
                    {t.services[s.slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={headingClass}>{f.company}</p>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6">
          <p className={headingClass}>{t.nav.language}</p>
          <LanguageList className="[&_a]:border-white/25 [&_a]:text-white/80 [&_a[aria-current]]:border-gold [&_a[aria-current]]:bg-gold [&_a[aria-current]]:text-ink" />
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} EduWrites. {f.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={openCookieSettings} className="hover:text-white">
                {t.cookies.settings}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
