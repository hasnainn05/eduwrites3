"use client";

import { ReactNode, useEffect } from "react";
import { AdminSidebar } from "@/client/components/AdminSidebar";
import { AdminMobileNav } from "@/client/components/AdminMobileNav";
import { AdminMobileMenu } from "@/client/components/AdminMobileMenu";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    // TEMPORARY DEMO MODE: let the admin panel open without logging in.
    if (DEMO_BYPASS_AUTH) return;

    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (res.status === 401) {
          router.replace("/login");
          return;
        }
        const data = await res.json();
        if (data?.user?.role !== "admin") {
          router.replace("/login");
        }
      } catch (error) {
        console.error("Failed to verify admin", error);
      }
    };

    fetchUser();
  }, [router]);

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-50">
      {/* Top bar */}
      <header className="flex h-16 flex-shrink-0 items-center border-b border-slate-200 bg-white px-4 sm:px-6">
        <div className="flex w-full items-center justify-between">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <Image src="/logo.webp" alt="" width={32} height={32} className="h-8 w-8" />
            <span className="flex items-baseline gap-1.5">
              <span className="font-serif text-lg font-semibold text-ink">EduWrites</span>
              <span className="rounded bg-gold-soft px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">
                Admin
              </span>
            </span>
          </Link>

          {DEMO_BYPASS_AUTH && (
            <span className="hidden rounded-full border border-dashed border-gold bg-gold-soft px-3 py-1 text-xs font-semibold text-ink sm:inline">
              Demo mode — no login required
            </span>
          )}

          <AdminMobileMenu />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden w-64 flex-shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white md:flex">
          <AdminSidebar />
        </aside>

        <main className="w-full flex-1 overflow-y-auto bg-slate-50 pb-20 md:pb-0">
          {children}
        </main>
      </div>

      <AdminMobileNav />
    </div>
  );
}
