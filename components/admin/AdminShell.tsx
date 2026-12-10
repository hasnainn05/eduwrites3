"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin/Sidebar";
import { AdminMobileNav } from "@/components/admin/MobileNav";
import { AdminTopbar } from "@/components/admin/Topbar";
import { AdminAccountProvider, type AdminAccount } from "@/components/admin/AdminAccount";
import { AdminActivityProvider } from "@/components/admin/AdminActivity";

/** The admin panel frame: checks the admin login, then shows the sidebar, top bar and page. */
export default function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [account, setAccount] = useState<AdminAccount | null>(null);

  // Only admins get in; everyone else is sent to log in and brought back.
  useEffect(() => {
    const toLogin = () => router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    fetch("/api/admin/account", { credentials: "include", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.role === "admin" || data?.role === "super_admin") setAccount(data);
        else toLogin();
      })
      .catch(toLogin);
  }, [router]);

  if (!account) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#f6f8fb]">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-[#3d5afe]"
          aria-label="Loading"
        />
      </div>
    );
  }

  return (
    <AdminAccountProvider value={{ account, setAccount }}>
      <AdminActivityProvider>
      {/* Fixed, full-screen app shell; only the content area scrolls. */}
      <div className="fixed inset-0 flex bg-[#f6f8fb]">
        <aside className="hidden w-64 flex-shrink-0 overflow-hidden bg-[#0b1020] md:block">
          <AdminSidebar />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <AdminTopbar />
          <main className="flex-1 overflow-y-auto bg-[#f6f8fb] pb-20 md:pb-6">{children}</main>
        </div>
        <AdminMobileNav />
      </div>
      </AdminActivityProvider>
    </AdminAccountProvider>
  );
}
