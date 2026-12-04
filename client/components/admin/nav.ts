import {
  LayoutDashboard,
  ShoppingBag,
  Star,
  Tags,
  Settings,
} from "lucide-react";

export const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Services & Pricing", href: "/admin/services", icon: Tags },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;
