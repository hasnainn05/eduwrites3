"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "@/client/components/admin/nav";

// The four most-used sections on the bottom bar; the rest live in the ⋯ menu.
const items = ADMIN_NAV.filter((i) =>
  ["/admin/dashboard", "/admin/orders", "/admin/quote-requests", "/admin/reviews"].includes(i.href),
);

export function AdminMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 h-16 border-t border-slate-200 bg-white md:hidden">
      <div className="flex h-full items-center">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-medium transition-colors ${
                active ? "text-[#3d5afe]" : "text-slate-500 hover:text-[#3d5afe]"
              }`}
            >
              <Icon size={20} className={active ? "text-[#3d5afe]" : ""} />
              <span className="text-[10px] leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
