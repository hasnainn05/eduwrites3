"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, ChevronDown, ExternalLink, LogOut } from "lucide-react";
import { getAvatar } from "@/lib/utils";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { AdminMobileMenu } from "@/client/components/AdminMobileMenu";

export function AdminTopbar() {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the account menu on outside click.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  const logout = async () => {
    try {
      setLoggingOut(true);
      await fetch("/api/auth/logout?scope=admin", { method: "POST" });
      router.replace("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  useEffect(() => {
    if (DEMO_BYPASS_AUTH) {
      setName("Demo Admin");
      return;
    }
    (async () => {
      try {
        const res = await fetch("/api/admin/account", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          setName(data?.name ?? "");
        }
      } catch {
        /* ignore */
      }
    })();
  }, []);

  return (
    <header className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3.5 sm:px-6">
      {/* Search (decorative for now) */}
      <div className="relative hidden min-w-0 flex-1 md:block">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder="Search everything"
          className="w-full max-w-sm rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#3d5afe] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3d5afe]/15"
        />
      </div>
      <span className="md:hidden" />

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/admin/orders"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#3d5afe] sm:flex"
          aria-label="Notifications"
        >
          <Bell size={17} />
        </Link>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-2 transition-colors hover:bg-slate-50 sm:pr-3"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2bc0ff] to-[#3d5afe] text-xs font-semibold text-white">
              {name ? getAvatar(name) : "A"}
            </span>
            <span className="hidden text-sm font-semibold text-slate-700 sm:inline">{name || "Admin"}</span>
            <ChevronDown
              size={15}
              className={`hidden text-slate-400 transition-transform sm:block ${menuOpen ? "rotate-180" : ""}`}
            />
          </button>
          {menuOpen && (
            <div
              role="menu"
              className="ew-pop absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-slate-100 bg-white py-1.5 shadow-lg"
            >
              <Link
                href="/"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <ExternalLink size={16} className="text-slate-400" /> View website
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={logout}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut size={16} /> {loggingOut ? "Logging out…" : "Log out"}
              </button>
            </div>
          )}
        </div>

        <Suspense fallback={null}>
          <AdminMobileMenu />
        </Suspense>
      </div>
    </header>
  );
}
