"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ADMIN_NAV, isNavActive } from "@/components/admin/nav";

// Bottom bar on phones: Overview + the main order views. Everything else
// (other order lists, Writers, Pricing, Payments, Account) is in the ⋮ menu.
const items = ADMIN_NAV.filter(
  (i) =>
    ![
      "/admin/account",
      "/admin/leads",
      "/admin/inbox",
      "/admin/campaigns",
      "/admin/payments",
      "/admin/orders?status=delivered",
      "/admin/orders?status=revision",
      "/admin/orders?status=cancelled",
      "/admin/pricing",
      "/admin/writers",
      "/admin/orders/deleted",
    ].includes(i.href),
);
const SHORT: Record<string, string> = {
  "Active orders": "Active",
  "Pending orders": "Pending",
  "Completed orders": "Completed",
  "All orders": "All",
};

function Bar() {
  const pathname = usePathname();
  const status = useSearchParams().get("status");
  return (
    <div className="flex h-full items-center">
      {items.map((item) => {
        const Icon = item.icon;
        const active = isNavActive(item, pathname, status);
        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors ${
              active ? "text-slate-900" : "text-slate-400 hover:text-slate-700"
            }`}
          >
            <Icon size={20} />
            <span className="text-[10px] leading-none">{SHORT[item.label] ?? item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

export function AdminMobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 h-16 border-t border-slate-200 bg-white md:hidden">
      <Suspense fallback={null}>
        <Bar />
      </Suspense>
    </nav>
  );
}
