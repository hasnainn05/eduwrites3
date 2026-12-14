"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { PricingProvider } from "@/lib/pricingClient";
import { usePathname } from "next/navigation";
import CookieConsent from "@/components/CookieConsent";
import ScrollReveal from "@/components/ScrollReveal";
import { splitLocale } from "@/lib/i18n/config";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const path = splitLocale(usePathname() || "/").path;
  // These pages are built from full-width bands, so they manage their own width.
  const isFullBleed = ["/", "/about", "/contact", "/login", "/signup"].includes(path) || path.startsWith("/services/");

  return (
    <PricingProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main
          className={
            isFullBleed
              ? "w-full flex-grow pt-[76px] sm:pt-[84px]"
              : "mx-auto w-full max-w-6xl flex-grow px-4 pb-16 pt-24 sm:px-6 md:px-8 md:pt-28 lg:px-10"
          }
        >
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <ScrollReveal />
        <CookieConsent />
      </div>
    </PricingProvider>
  );
}
