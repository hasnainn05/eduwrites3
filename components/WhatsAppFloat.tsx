"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/components/i18n/I18n";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Floating WhatsApp button shown on every public page. WhatsApp is our only
 * live-chat channel.
 */
export default function WhatsAppFloat() {
  const { t } = useI18n();
  return (
    <a
      href={whatsappUrl(t.common.whatsappHelp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.liveChatAria}
      className="group fixed bottom-5 right-4 z-50 flex flex-col items-end gap-2 md:bottom-6 md:right-6"
    >
      <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold sm:px-3.5 sm:py-2 sm:text-sm text-ink shadow-lg ring-1 ring-black/5 transition-transform group-hover:-translate-y-0.5">
        {t.common.liveChat}
      </span>
      <span className="relative flex h-12 w-12 items-center sm:h-14 sm:w-14 justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/40 transition-transform group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" aria-hidden />
        <WhatsAppIcon size={28} className="relative !text-white" />
      </span>
    </a>
  );
}
