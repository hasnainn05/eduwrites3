"use client";

// Cookie consent (needed in the EU before the Meta Pixel may load). Shown
// until the visitor accepts or refuses; "Cookie settings" in the footer opens
// it again. Accepting loads the pixel and records this page view; Meta's
// script records later page changes itself.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/components/i18n/I18n";
import { getConsent, setConsent, track, type Consent } from "@/lib/metaPixel";

export const openCookieSettings = () => window.dispatchEvent(new Event("cookie-settings"));

export default function CookieConsent() {
  const { t, href } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent === "granted") track("PageView");
    else if (consent === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("cookie-settings", reopen);
    return () => window.removeEventListener("cookie-settings", reopen);
  }, []);

  if (!open) return null;

  const choose = (v: Consent) => {
    const before = getConsent();
    setConsent(v);
    setOpen(false);
    if (v === "granted" && before !== "granted") track("PageView");
  };

  const c = t.cookies;
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={c.settings}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-border bg-white p-4 shadow-[0_12px_40px_-12px_rgba(30,20,80,0.35)] sm:bottom-5 sm:p-5"
    >
      <p className="text-sm leading-relaxed text-ink">
        {c.text}{" "}
        <Link href={href("/privacy") + "#cookies"} className="font-medium text-[#5b21b6] underline underline-offset-2">
          {c.privacy}
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-lg border border-[#5b21b6] px-4 py-2.5 text-sm font-semibold text-[#5b21b6] transition-colors hover:bg-[#5b21b6]/5"
        >
          {c.refuse}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-lg bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          {c.accept}
        </button>
      </div>
    </div>
  );
}
