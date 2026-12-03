"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Mail, Bell, ChevronDown } from "lucide-react";
import { getAvatar } from "@/lib/utils";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { AdminMobileMenu } from "@/client/components/AdminMobileMenu";

const TITLES: { match: string; title: string }[] = [
  { match: "/admin/dashboard", title: "Dashboard" },
  { match: "/admin/orders", title: "Orders" },
  { match: "/admin/quote-requests", title: "Messages" },
  { match: "/admin/reviews", title: "Reviews" },
  { match: "/admin/services", title: "Services & Pricing" },
  { match: "/admin/settings", title: "Settings" },
];

export function AdminTopbar() {
  const pathname = usePathname();
  const [name, setName] = useState<string>("");

  useEffect(() => {
    if (DEMO_BYPASS_AUTH) {
      setName("Demo Admin");
      return;
    }
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          setName(data?.user?.name ?? "");
        }
      } catch {
        /* ignore */
      }
    })();
  }, []);

  const title = TITLES.find((t) => pathname.startsWith(t.match))?.title ?? "Dashboard";
  const firstName = name ? name.split(" ")[0] : "there";

  return (
    <header className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3.5 sm:px-6">
      <div className="min-w-0">
        <h1 className="truncate text-lg font-bold text-[#3d5afe] sm:text-xl">{title}</h1>
        <p className="truncate text-xs text-slate-400 sm:text-sm">Hi {firstName}, welcome back!</p>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search (decorative) */}
        <div className="relative hidden lg:block">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search everything"
            className="w-56 rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#3d5afe] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3d5afe]/15 xl:w-64"
          />
        </div>

        <Link
          href="/admin/quote-requests"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#3d5afe] sm:flex"
          aria-label="Messages"
        >
          <Mail size={17} />
        </Link>
        <Link
          href="/admin/quote-requests"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#3d5afe] sm:flex"
          aria-label="Notifications"
        >
          <Bell size={17} />
        </Link>

        <div className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-2 sm:pr-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2bc0ff] to-[#3d5afe] text-xs font-semibold text-white">
            {name ? getAvatar(name) : "A"}
          </span>
          <span className="hidden text-sm font-semibold text-slate-700 sm:inline">
            {name || "Admin"}
          </span>
          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </div>

        <AdminMobileMenu />
      </div>
    </header>
  );
}
