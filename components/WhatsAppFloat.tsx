"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const WHATSAPP_NUMBER = "447490324140";
export const whatsappUrl = (text = "Hi EduWrites, I need help with my order.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/**
 * Floating WhatsApp button shown on every public page. WhatsApp is our only
 * live-chat channel. On mobile it sits above the bottom navigation bar.
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp for live chat"
      className="group fixed bottom-20 right-4 z-50 flex items-center gap-2.5 md:bottom-6 md:right-6"
    >
      <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold sm:px-3.5 sm:py-2 sm:text-sm text-ink shadow-lg ring-1 ring-black/5 transition-transform group-hover:-translate-x-0.5">
        Contact for live chat
      </span>
      <span className="relative flex h-12 w-12 items-center sm:h-14 sm:w-14 justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/40 transition-transform group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" aria-hidden />
        <WhatsAppIcon size={28} className="relative !text-white" />
      </span>
    </a>
  );
}
