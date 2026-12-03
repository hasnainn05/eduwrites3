import {
  LayoutDashboard,
  ShoppingBag,
  Inbox,
  Star,
  Tags,
  Settings,
} from "lucide-react";

export const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Messages", href: "/admin/quote-requests", icon: Inbox },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Services & Pricing", href: "/admin/services", icon: Tags },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;
