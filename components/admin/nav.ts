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
  CircleUserRound,
  CreditCard,
  ClipboardList,
  Contact,
  Trash2,
  Inbox,
  Megaphone,
  Star,
} from "lucide-react";

export type AdminNavItem = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  /** For order links: the ?status= value this item shows ("" = all). */
  status?: string;
  /** Badge from the counts endpoint (e.g. new leads). */
  countKey?: "newLeads" | "unreadMail" | "newReviews";
  /** Shorter name inside its group (e.g. "Active" under Orders). */
  short?: string;
  /** A group that opens to show these links (e.g. Orders). */
  children?: AdminNavItem[];
};

export type AdminNavSection = { title?: string; items: AdminNavItem[] };

/** Every order list, under the Orders group. */
export const ORDER_NAV: AdminNavItem[] = [
  { label: "Active orders", short: "Active", href: "/admin/orders?status=active", icon: Clock, status: "active" },
  { label: "Pending orders", short: "Pending", href: "/admin/orders?status=pending", icon: Hourglass, status: "pending" },
  { label: "Revision requests", short: "Revisions", href: "/admin/orders?status=revision", icon: RotateCcw, status: "revision" },
  { label: "Delivered orders", short: "Delivered", href: "/admin/orders?status=delivered", icon: PackageCheck, status: "delivered" },
  { label: "Completed orders", short: "Completed", href: "/admin/orders?status=completed", icon: CheckCircle2, status: "completed" },
  { label: "Cancelled orders", short: "Cancelled", href: "/admin/orders?status=cancelled", icon: XCircle, status: "cancelled" },
  { label: "All orders", short: "All", href: "/admin/orders", icon: ListOrdered, status: "" },
  { label: "Deleted orders", short: "Deleted", href: "/admin/orders/deleted", icon: Trash2 },
];

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    items: [
      { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
      { label: "Orders", href: "/admin/orders", icon: ClipboardList, children: ORDER_NAV },
      { label: "Leads", href: "/admin/leads", icon: Contact, countKey: "newLeads" },
      { label: "Inbox", href: "/admin/inbox", icon: Inbox, countKey: "unreadMail" },
      { label: "Campaigns", href: "/admin/campaigns", icon: Megaphone },
      { label: "Reviews", href: "/admin/reviews", icon: Star, countKey: "newReviews" },
    ],
  },
  {
    title: "Business",
    items: [
      { label: "Writers", href: "/admin/writers", icon: PenLine },
      { label: "Pricing", href: "/admin/pricing", icon: Tags },
      { label: "Payments", href: "/admin/payments", icon: CreditCard },
    ],
  },
];

/** Pinned to the bottom of the sidebar. */
export const ADMIN_NAV_FOOTER: AdminNavItem[] = [{ label: "Account", href: "/admin/account", icon: CircleUserRound }];

/** Every page link (groups opened up), for the phone menus. */
export const ADMIN_NAV: AdminNavItem[] = [
  ...ADMIN_NAV_SECTIONS.flatMap((s) => s.items.flatMap((i) => i.children ?? [i])),
  ...ADMIN_NAV_FOOTER,
];

/** Is any page of this group (e.g. any order list or order) open? */
export const isGroupActive = (item: AdminNavItem, pathname: string) =>
  Boolean(item.children) && pathname.startsWith("/admin/orders");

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
