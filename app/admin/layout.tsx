"use client";

import { ReactNode, useEffect } from "react";
import { AdminSidebar } from "@/client/components/AdminSidebar";
import { AdminMobileNav } from "@/client/components/AdminMobileNav";
import { AdminTopbar } from "@/client/components/AdminTopbar";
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
        if (data?.user?.role !== "admin" && data?.user?.role !== "super_admin") {
          router.replace("/login");
        }
      } catch (error) {
        console.error("Failed to verify admin", error);
      }
    };

    fetchUser();
  }, [router]);

  return (
    // Fixed, full-screen app shell — no frame; the page itself never scrolls.
    <div className="fixed inset-0 flex bg-[#f6f8fb]">
      {/* Dark sidebar — scrolls on its own */}
      <aside className="hidden w-64 flex-shrink-0 overflow-hidden bg-[#0b1020] md:block">
        <AdminSidebar />
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminTopbar />

        {DEMO_BYPASS_AUTH && (
          <div className="flex-shrink-0 border-b border-amber-100 bg-amber-50 px-4 py-1.5 text-center text-xs font-medium text-amber-700 sm:px-6">
            Demo mode — no login required
          </div>
        )}

        {/* Only the content scrolls */}
        <main className="flex-1 overflow-y-auto bg-[#f6f8fb] pb-20 md:pb-6">{children}</main>
      </div>

      <AdminMobileNav />
    </div>
  );
}
