"use client";

import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import NotificationItem from "./NotificationItem";
import { markNotificationsRead, refreshNotifications, useNotifications } from "./store";

/** Header bell for signed-in students: unread count and the latest notifications. */
export default function NotificationBell() {
  const { t } = useI18n();
  const nt = t.notifications;
  const { items, unread } = useNotifications();
  const [open, setOpen] = useState(false);
  // Notifications that were unread when the list was opened stay highlighted.
  const [fresh, setFresh] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  // Check on load, when the tab comes back into view, and every minute.
  useEffect(() => {
    refreshNotifications();
    const onVisible = () => document.visibilityState === "visible" && refreshNotifications();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    const timer = setInterval(onVisible, 60_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    if (!open) {
      setFresh(items.filter((n) => !n.read).map((n) => n._id));
      markNotificationsRead();
    }
    setOpen((o) => !o);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={unread ? `${nt.title}, ${fill(nt.unread, { n: unread })}` : nt.title}
        className="relative flex h-8 w-8 items-center justify-center rounded-md text-ink hover:bg-secondary sm:h-9 sm:w-9"
      >
        <Bell size={18} aria-hidden />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] sm:right-0.5 sm:top-0.5 items-center justify-center rounded-full bg-[#7c3aed] px-1 text-[11px] font-bold leading-none text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      {open && (
        <div className="ew-pop fixed inset-x-3 top-16 z-50 overflow-hidden rounded-lg border border-border bg-white shadow-lg sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-96">
          <p className="border-b border-border px-4 py-3 text-sm font-semibold text-ink">{nt.title}</p>
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">{nt.empty}</p>
          ) : (
            <div className="max-h-[60vh] divide-y divide-border overflow-y-auto">
              {items.map((n) => (
                <NotificationItem key={n._id} n={n} highlight={fresh.includes(n._id)} onOpen={() => setOpen(false)} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
