"use client";

// Live refresh for the admin panel. Every few seconds (while the tab is
// visible, and straight away when the admin comes back to it) we ask the
// server whether anything about orders changed. If it did, `version` goes up
// and every page that uses it reloads its data. A new order or revision
// request is also announced with a toast.
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const POLL_MS = 10_000;

type Activity = {
  stamp: string;
  lastOrder: { id: string; at: string } | null;
  lastRevision: { orderId: string; at: string } | null;
};

const Ctx = createContext(0);

const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;

export function AdminActivityProvider({ children }: { children: ReactNode }) {
  const [version, setVersion] = useState(0);
  const last = useRef<Activity | null>(null);
  const router = useRouter();

  useEffect(() => {
    let alive = true;
    let busy = false;
    const check = async () => {
      if (busy || document.visibilityState !== "visible") return;
      busy = true;
      try {
        const res = await fetch("/api/admin/activity", { credentials: "include", cache: "no-store" });
        if (!res.ok || !alive) return;
        const now = (await res.json()) as Activity;
        const before = last.current;
        last.current = now;
        if (!before || before.stamp === now.stamp) return;
        setVersion((v) => v + 1);
        if (now.lastOrder && now.lastOrder.at > (before.lastOrder?.at ?? "")) {
          const id = now.lastOrder.id;
          toast.info(`New order ${orderNo(id)} received`, { onClick: () => router.push(`/admin/orders/${id}`) });
        }
        if (now.lastRevision && now.lastRevision.at > (before.lastRevision?.at ?? "")) {
          const id = now.lastRevision.orderId;
          toast.warn(`Revision requested on order ${orderNo(id)}`, {
            onClick: () => router.push(`/admin/orders/${id}`),
          });
        }
      } catch {
        // Offline for a moment: try again on the next tick.
      } finally {
        busy = false;
      }
    };
    check();
    const timer = setInterval(check, POLL_MS);
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [router]);

  return <Ctx.Provider value={version}>{children}</Ctx.Provider>;
}

/** Goes up each time something about orders changes; use it as an effect dependency to reload. */
export const useAdminActivity = () => useContext(Ctx);
