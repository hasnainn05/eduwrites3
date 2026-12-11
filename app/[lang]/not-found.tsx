"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/components/i18n/I18n";

export default function NotFound() {
  const { t, href } = useI18n();
  const n = t.notFound;
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{n.eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-ink">{n.title}</h1>
        <p className="mt-3 text-muted-foreground">{n.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={href("/")}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink-soft"
          >
            <ArrowLeft size={16} aria-hidden /> {n.home}
          </Link>
          <Link
            href={href("/order")}
            className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            {n.order}
          </Link>
        </div>
      </div>
    </div>
  );
}
