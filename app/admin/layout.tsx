"use client";

import { ReactNode, useEffect, useState } from "react";
import { AdminSidebar } from "@/client/components/AdminSidebar";
import { AdminMobileNav } from "@/client/components/AdminMobileNav";
import { AdminTopbar } from "@/client/components/AdminTopbar";
import { useRouter } from "next/navigation";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  // Demo previews open without a login; the live site waits for an admin check.
  const [allowed, setAllowed] = useState(DEMO_BYPASS_AUTH);

  useEffect(() => {
    if (DEMO_BYPASS_AUTH) return;
    const toLogin = () => router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    fetch("/api/auth/me", { credentials: "include", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const role = data?.user?.role;
        if (role === "admin" || role === "super_admin") setAllowed(true);
        else toLogin();
      })
      .catch(toLogin);
  }, [router]);

  if (!allowed) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#f6f8fb]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-[#3d5afe]" aria-label="Loading" />
      </div>
    );
  }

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

        {/* Only the content scrolls */}
        <main className="flex-1 overflow-y-auto bg-[#f6f8fb] pb-20 md:pb-6">{children}</main>
      </div>

      <AdminMobileNav />
    </div>
  );
}
