import {
  PackageCheck,
  RotateCcw,
  CheckCircle2,
  Clock,
  Hourglass,
  XCircle,
  LayoutDashboard,
  ListOrdered,
  PenLine,
  Tags,
  Settings,
  Trash2,
  CreditCard,
} from "lucide-react";

export type AdminNavItem = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  /** For order links: the ?status= value this item shows ("" = all). */
  status?: string;
};

export type AdminNavSection = { title?: string; items: AdminNavItem[] };

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    items: [{ label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Orders",
    items: [
      { label: "Active orders", href: "/admin/orders?status=active", icon: Clock, status: "active" },
      { label: "Pending orders", href: "/admin/orders?status=pending", icon: Hourglass, status: "pending" },
      { label: "Awaiting payment", href: "/admin/orders?status=unpaid", icon: CreditCard, status: "unpaid" },
      { label: "Revision requests", href: "/admin/orders?status=revision", icon: RotateCcw, status: "revision" },
      { label: "Delivered orders", href: "/admin/orders?status=delivered", icon: PackageCheck, status: "delivered" },
      { label: "Completed orders", href: "/admin/orders?status=completed", icon: CheckCircle2, status: "completed" },
      { label: "Cancelled orders", href: "/admin/orders?status=cancelled", icon: XCircle, status: "cancelled" },
      { label: "All orders", href: "/admin/orders", icon: ListOrdered, status: "" },
      { label: "Deleted orders", href: "/admin/orders/deleted", icon: Trash2 },
    ],
  },
  {
    title: "Business",
    items: [
      { label: "Writers", href: "/admin/writers", icon: PenLine },
      { label: "Pricing", href: "/admin/pricing", icon: Tags },
    ],
  },
];

/** Pinned to the bottom of the sidebar. */
export const ADMIN_NAV_FOOTER: AdminNavItem[] = [{ label: "Settings", href: "/admin/settings", icon: Settings }];

export const ADMIN_NAV: AdminNavItem[] = [...ADMIN_NAV_SECTIONS.flatMap((s) => s.items), ...ADMIN_NAV_FOOTER];

/** Is this nav item the current page? Order items also compare ?status=. */
export function isNavActive(item: AdminNavItem, pathname: string, status: string | null) {
  if (item.status !== undefined) {
    if (pathname !== "/admin/orders") {
      // On an order's detail page, highlight "All orders".
      return (
        item.status === "" && pathname.startsWith("/admin/orders/") && !pathname.startsWith("/admin/orders/deleted")
      );
    }
    const s = status === "in-progress" ? "active" : status;
    const current = s && ["active", "pending", "revision", "delivered", "completed", "cancelled"].includes(s) ? s : "";
    return current === item.status;
  }
  return pathname === item.href || pathname.startsWith(item.href + "/");
}
