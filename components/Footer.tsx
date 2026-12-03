"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { getService, servicesIn } from "@/lib/services";

const writingLinks = ["essay", "assignment", "research", "literature-review", "thesis", "dissertation"];

const company = [
  { label: "About us", href: "/about" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin") || pathname.startsWith("/profile")) {
    return null;
  }

  const linkClass = "text-sm text-white/70 transition-colors hover:text-white";
  const headingClass =
    "mb-4 text-xs font-bold uppercase tracking-[0.14em] text-gold";

  return (
    <footer className="bg-ink pb-20 text-white md:pb-0">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label="EduWrites home">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white">
                <Image src="/logo.webp" alt="" width={30} height={30} />
              </span>
              <span className="font-serif text-2xl font-semibold">EduWrites</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Academic writing and editing by subject specialists, trusted by
              more than 50,000 students.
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
                  href="https://wa.me/13658291551"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  +1 365 829 1551
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className={headingClass}>Writing</p>
            <ul className="space-y-2.5">
              {writingLinks.map((slug) => getService(slug)!).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={headingClass}>Editing</p>
            <ul className="space-y-2.5">
              {servicesIn("editing").map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={headingClass}>Company</p>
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

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EduWrites. All rights reserved.</p>
          <ul className="flex gap-6">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
