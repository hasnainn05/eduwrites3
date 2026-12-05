"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, DollarSign, BookOpen, User } from "lucide-react";
import { useState, useEffect } from "react";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [selectedTab, setSelectedTab] = useState<string>("/");

  const navItems = [
    { label: "Home", icon: Home, path: "/" },
    { label: "Services", icon: ShoppingBag, path: "/#services" },
    { label: "Pricing", icon: DollarSign, path: "/#pricing" },
    { label: "About", icon: BookOpen, path: "/about" },
    { label: "Profile", icon: User, path: "/profile" },
  ];

  useEffect(() => {
    // Update selected tab based on pathname
    if (pathname === "/" || pathname.startsWith("/")) {
      // For home page, keep the previously selected tab if it's one of the home sections
      if (
        pathname === "/" &&
        (selectedTab === "/" || selectedTab === "/#services" || selectedTab === "/#pricing")
      ) {
        // Keep the current selection
        return;
      }
      // For other pages, select the matching tab
      const matchingTab = navItems.find((item) => {
        if (item.path === "/") return pathname === "/";
        if (item.path.startsWith("/#")) return false;
        return pathname === item.path || pathname.startsWith(item.path + "/");
      });
      if (matchingTab) {
        setSelectedTab(matchingTab.path);
      } else if (pathname === "/") {
        setSelectedTab("/");
      }
    }
  }, [pathname]);

  const isActive = (path: string) => selectedTab === path;

  return (
    <nav
      aria-label="Quick links"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex h-16 max-w-md items-center justify-between gap-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setSelectedTab(item.path)}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-all duration-300 ${
                active ? "text-ink" : "text-muted-foreground hover:text-ink"
              }`}
              title={item.label}
            >
              <Icon size={20} aria-hidden strokeWidth={active ? 2.25 : 1.75} />
              <span
                className={`whitespace-nowrap ${
                  active ? "text-[11px] font-semibold" : "text-[11px] font-medium"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
