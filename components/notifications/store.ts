"use client";

// One shared copy of the student's notifications for the header bell and the
// profile page, refreshed from /api/notifications.
import { useSyncExternalStore } from "react";
import type { NotificationOut } from "@/lib/notifications";

type State = { items: NotificationOut[]; unread: number };
const EMPTY: State = { items: [], unread: 0 };
let state: State = EMPTY;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

export async function refreshNotifications() {
  try {
    const res = await fetch("/api/notifications", { credentials: "include", cache: "no-store" });
    if (res.ok) set(await res.json());
    else if (res.status === 401) set(EMPTY);
  } catch {
    // Offline or a network blip: keep what we have and try again later.
  }
}

/** Mark some notifications (or all, without ids) as read. Updates the page at once. */
export async function markNotificationsRead(ids?: string[]) {
  const unread = state.items.filter((n) => !n.read && (!ids || ids.includes(n._id)));
  if (unread.length === 0) return;
  set({
    items: state.items.map((n) => (unread.includes(n) ? { ...n, read: true } : n)),
    unread: Math.max(0, state.unread - unread.length),
  });
  try {
    await fetch("/api/notifications", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ids ? { ids } : {}),
    });
  } catch {
    // The next refresh brings the server's state back.
  }
}

export const clearNotifications = () => set(EMPTY);

export function useNotifications() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => EMPTY,
  );
}

/** Ask the profile page to show an order (used by links from notifications). */
export const OPEN_ORDER_EVENT = "ew:open-order";
export const openOrder = (orderId: string) => window.dispatchEvent(new CustomEvent(OPEN_ORDER_EVENT, { detail: orderId }));
