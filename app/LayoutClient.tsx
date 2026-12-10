"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { PricingProvider } from "@/lib/pricingClient";
import { usePathname } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  // These pages are built from full-width bands, so they manage their own width.
  const isFullBleed =
    ["/", "/about", "/contact", "/login", "/signup"].includes(pathname) || pathname.startsWith("/services/");

  return (
    <PricingProvider>
      <div className="flex min-h-screen flex-col bg-background">
        {!isAdminRoute && <Header />}
        <main
          className={
            isFullBleed
              ? "w-full flex-grow pt-16"
              : "mx-auto w-full max-w-6xl flex-grow px-4 pb-16 pt-24 sm:px-6 md:px-8 md:pt-28 lg:px-10"
          }
        >
          {children}
        </main>
        {!isAdminRoute && <Footer />}
        {!isAdminRoute && <WhatsAppFloat />}
        {!isAdminRoute && <ScrollReveal />}
      </div>
    </PricingProvider>
  );
}
