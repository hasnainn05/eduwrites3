"use client";

import { useState, useRef, useEffect } from "react";
import { MoreVertical, Home, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ADMIN_NAV, isNavActive } from "@/components/admin/nav";
import { countFor, useOrderCounts } from "@/components/admin/useOrderCounts";

export function AdminMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const status = useSearchParams().get("status");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);
  const counts = useOrderCounts();

  return (
    <div className="relative md:hidden" ref={menuRef}>
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100"
        aria-label="Menu"
      >
        <MoreVertical size={22} />
      </button>

      {isOpen && (
        <div className="ew-pop absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item, pathname, status);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Icon size={17} className={active ? "text-slate-900" : "text-slate-500"} />
                <span className="flex-1">{item.label}</span>
                {(item.countKey ? counts?.[item.countKey] || undefined : countFor(counts, item.status)) !== undefined && (
                  <span className="rounded-full bg-slate-100 px-1.5 text-xs font-semibold tabular-nums text-slate-600">
                    {item.countKey ? counts?.[item.countKey] : countFor(counts, item.status)}
                  </span>
                )}
              </Link>
            );
          })}
          <Link
            href="/"
            className="flex items-center gap-3 border-t border-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Home size={17} /> Back to site
          </Link>
          <button
            onClick={async () => {
              try {
                await fetch("/api/auth/logout?scope=admin", { method: "POST" });
              } catch {}
              router.replace("/login");
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <LogOut size={17} /> Log out
          </button>
        </div>
      )}
    </div>
  );
}
