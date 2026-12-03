"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ExternalLink, LogOut } from "lucide-react";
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

  const isActive = (href: string) =>
    href === "/admin/services" ? pathname.startsWith(href) : pathname === href;

  return (
    <div className="flex h-full w-full flex-col bg-[#0b1020] text-slate-300">
      {/* Logo */}
      <div className="flex flex-shrink-0 items-center gap-2.5 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#2bc0ff] to-[#3d5afe] shadow-sm">
          <Image src="/logo.webp" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
        </span>
        <span className="text-lg font-bold tracking-tight text-white">EduWrites</span>
      </div>

      {/* Nav */}
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#3d5afe] text-white shadow-sm shadow-[#3d5afe]/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={19} className={active ? "text-white" : "text-slate-500"} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="flex-shrink-0 space-y-2 border-t border-white/5 p-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-full bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3246e8]"
        >
          <ExternalLink size={16} /> Go to Homepage
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={16} /> {loading ? "Logging out…" : "Log out"}
        </button>
      </div>
    </div>
  );
}
