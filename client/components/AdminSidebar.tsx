"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Home, LogOut } from "lucide-react";
import { ADMIN_NAV } from "@/client/components/admin/nav";

export function AdminSidebar() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      setLoading(true);
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
    } catch (err) {
      console.log("Error : ", err);
    } finally {
      setLoading(false);
    }
  };

  const linkClass = (active: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
      active ? "bg-ink text-white" : "text-slate-600 hover:bg-slate-100 hover:text-ink"
    }`;

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto p-3">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={linkClass(active)}>
              <Icon size={18} className={active ? "text-gold" : ""} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex-shrink-0 space-y-1 border-t border-slate-200 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink"
        >
          <Home size={18} />
          <span>Back to site</span>
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut size={18} />
          <span>{loading ? "Logging out…" : "Log out"}</span>
        </button>
      </div>
    </div>
  );
}
