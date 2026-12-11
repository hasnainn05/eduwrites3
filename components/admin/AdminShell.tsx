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
  // A server hiccup or dropped connection is retried rather than treated as
  // signed out, so a brief error never throws an admin out of the panel.
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const toLogin = () => router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    const retry = (attempt: number) => {
      if (attempt < 5) timer = setTimeout(() => load(attempt + 1), 1500 * (attempt + 1));
      else toLogin();
    };
    const load = async (attempt: number) => {
      try {
        const res = await fetch("/api/admin/account", { credentials: "include", cache: "no-store" });
        if (!alive) return;
        if (res.status === 401 || res.status === 403) return toLogin();
        if (!res.ok) return retry(attempt);
        const data = await res.json();
        if (data?.role === "admin" || data?.role === "super_admin") setAccount(data);
        else toLogin();
      } catch {
        if (alive) retry(attempt);
      }
    };
    load(0);
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, [router]);

  if (!account) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--adm-bg)]">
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
      <div className="fixed inset-0 flex bg-[var(--adm-bg)]">
        <aside className="hidden w-64 flex-shrink-0 overflow-hidden border-r border-[var(--adm-side-border)] bg-[var(--adm-side)] md:block">
          <AdminSidebar />
        </aside>
        <div className="admin-surface flex min-w-0 flex-1 flex-col overflow-hidden">
          <AdminTopbar />
          <main className="flex-1 overflow-y-auto bg-[var(--adm-bg)] pb-20 md:pb-6">{children}</main>
        </div>
        <div className="admin-surface">
          <AdminMobileNav />
        </div>
      </div>
      </AdminActivityProvider>
    </AdminAccountProvider>
  );
}
