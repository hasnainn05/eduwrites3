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
    <div className="min-h-screen bg-slate-200/70 sm:p-4 lg:p-5">
      {/* Rounded dark frame */}
      <div className="h-screen bg-[#0b1020] sm:h-[calc(100vh-2rem)] sm:rounded-[28px] sm:p-2.5 sm:shadow-2xl lg:h-[calc(100vh-2.5rem)]">
        <div className="flex h-full overflow-hidden bg-slate-50 sm:rounded-[20px]">
          {/* Sidebar */}
          <aside className="hidden w-64 flex-shrink-0 flex-col overflow-y-auto border-r border-slate-100 bg-white md:flex">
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

            <main className="flex-1 overflow-y-auto bg-slate-50 pb-20 md:pb-6">{children}</main>
          </div>
        </div>
      </div>

      <AdminMobileNav />
    </div>
  );
}
