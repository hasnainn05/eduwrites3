"use client";

import { Suspense, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { ADMIN_NAV_FOOTER, ADMIN_NAV_SECTIONS, isGroupActive, isNavActive, type AdminNavItem } from "@/components/admin/nav";
import { countFor, useOrderCounts } from "@/components/admin/useOrderCounts";

function NavLink({
  item,
  active,
  count,
  short,
}: {
  item: AdminNavItem;
  active: boolean;
  count?: number;
  /** Use the item's short name (inside a group). */
  short?: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
        active ? "bg-gradient-to-r from-[#6366f1]/30 to-[#6366f1]/[0.06] text-white" : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
      }`}
    >
      {active && <span className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#818cf8]" aria-hidden />}
      <Icon size={18} className={active ? "text-[#a5b4fc]" : "text-slate-500"} />
      <span className="flex-1">{short && item.short ? item.short : item.label}</span>
      {count !== undefined && (
        <span
          className={`min-w-[1.5rem] rounded-full px-1.5 py-0.5 text-center text-[11px] font-semibold tabular-nums ${
            active ? "bg-white/20 text-white" : "bg-white/[0.07] text-slate-300"
          }`}
        >
          {count}
        </span>
      )}
    </Link>
  );
}

const OPEN_KEY = "eduwrites-admin-orders-open";

/**
 * A group such as Orders: one line that opens to show its links. It opens by
 * itself on any order page and remembers being opened or closed.
 */
function NavGroup({
  item,
  pathname,
  status,
  counts,
}: {
  item: AdminNavItem;
  pathname: string;
  status: string | null;
  counts: ReturnType<typeof useOrderCounts>;
}) {
  const here = isGroupActive(item, pathname);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(OPEN_KEY);
    } catch {
      /* storage blocked */
    }
    setOpen(here || saved !== "0");
  }, [here]);
  const toggle = () =>
    setOpen((o) => {
      try {
        localStorage.setItem(OPEN_KEY, o ? "0" : "1");
      } catch {
        /* storage blocked */
      }
      return !o;
    });
  const Icon = item.icon;
  const waiting = (counts?.pending ?? 0) + (counts?.revision ?? 0);
  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className={`relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
          here && !open ? "bg-gradient-to-r from-[#6366f1]/30 to-[#6366f1]/[0.06] text-white" : "text-slate-300 hover:bg-white/[0.04] hover:text-slate-100"
        }`}
      >
        <Icon size={18} className={here ? "text-white" : "text-slate-500"} />
        <span className="flex-1 text-left">{item.label}</span>
        {!open && waiting > 0 && (
          <span className="min-w-[1.5rem] rounded-full bg-amber-400/90 px-1.5 py-0.5 text-center text-[11px] font-semibold tabular-nums text-slate-900">
            {waiting}
          </span>
        )}
        <ChevronDown size={15} className={`text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="ml-[1.35rem] mt-1 space-y-1 border-l border-white/[0.08] pl-2">
          {item.children!.map((child) => (
            <NavLink
              key={child.href}
              item={child}
              active={isNavActive(child, pathname, status)}
              count={countFor(counts, child.status)}
              short
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SidebarNav() {
  const pathname = usePathname();
  const status = useSearchParams().get("status");
  const counts = useOrderCounts();

  return (
    <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {ADMIN_NAV_SECTIONS.map((section, i) => (
        <div key={section.title ?? i}>
          {section.title && (
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              {section.title}
            </p>
          )}
          <div className="space-y-1">
            {section.items.map((item) => {
              if (item.children)
                return <NavGroup key={item.href} item={item} pathname={pathname} status={status} counts={counts} />;
              return (
                <NavLink
                  key={item.href}
                  item={item}
                  active={isNavActive(item, pathname, status)}
                  count={item.countKey ? counts?.[item.countKey] || undefined : countFor(counts, item.status)}
                />
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function SidebarFooter() {
  const pathname = usePathname();
  const status = useSearchParams().get("status");
  return (
    <div className="flex-shrink-0 space-y-1 border-t border-white/5 px-3 py-3">
      {ADMIN_NAV_FOOTER.map((item) => (
        <NavLink key={item.href} item={item} active={isNavActive(item, pathname, status)} />
      ))}
    </div>
  );
}

export function AdminSidebar() {
  return (
    <div className="flex h-full w-full flex-col bg-[var(--adm-side)] text-slate-300">
      {/* Logo */}
      <div className="flex flex-shrink-0 items-center gap-2.5 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white">
          <Image src="/logo.webp" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
        </span>
        <span className="text-lg font-bold tracking-tight text-white">EduWrites</span>
      </div>

      <Suspense fallback={<div className="flex-1" />}>
        <SidebarNav />
        <SidebarFooter />
      </Suspense>
    </div>
  );
}
