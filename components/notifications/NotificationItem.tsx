"use client";

import Link from "next/link";
import { CheckCircle2, PackageCheck, XCircle } from "lucide-react";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import { paperFromLabel } from "@/lib/i18n/options";
import type { NotificationOut } from "@/lib/notifications";
import { cn } from "@/lib/utils";
import { openOrder } from "./store";

const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;

/** "3 hours ago" in the page's language. */
function timeAgo(iso: string, lang: string) {
  const s = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, secs] of steps) if (Math.abs(s) >= secs) return rtf.format(Math.round(s / secs), unit);
  return rtf.format(0, "second"); // "now", "maintenant", "jetzt"…
}

/** One notification, linking to the order on the profile page. */
export default function NotificationItem({
  n,
  highlight,
  onOpen,
}: {
  n: NotificationOut;
  highlight?: boolean;
  onOpen?: () => void;
}) {
  const { t, lang, href } = useI18n();
  const nt = t.notifications;
  const look = {
    delivered: { Icon: PackageCheck, color: "text-[#3d5afe]" },
    completed: { Icon: CheckCircle2, color: "text-emerald-600" },
    cancelled: { Icon: XCircle, color: "text-red-600" },
  }[n.type] ?? { Icon: CheckCircle2, color: "text-emerald-600" };
  const Icon = look.Icon;
  const text = fill(nt[n.type] ?? nt.completed, {
    no: orderNo(n.orderId),
    paper: paperFromLabel(t.options, n.paperType) || t.profile.order,
  });
  return (
    <Link
      href={`${href("/profile")}#order-${n.orderId}`}
      onClick={() => {
        openOrder(n.orderId);
        onOpen?.();
      }}
      className={cn(
        "flex gap-3 px-4 py-3 text-start transition-colors hover:bg-secondary",
        highlight && "bg-gold-soft/40",
      )}
    >
      <Icon size={18} aria-hidden className={cn("mt-0.5 shrink-0", look.color)} />
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-snug text-ink">{text}</span>
        <span className="mt-1 block text-xs text-muted-foreground">{timeAgo(n.createdAt, lang)}</span>
      </span>
      {highlight && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#7c3aed]" aria-label={nt.new} />}
    </Link>
  );
}
