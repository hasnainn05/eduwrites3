"use client";
import { ReactNode, useEffect, useState } from "react";
import { UserContext, type TUser } from "./UserContext";

export default function UserContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Who is signed in. Only a clear "not signed in" (401) counts as signed
  // out; a server hiccup or a dropped connection is retried, so a brief
  // error never makes the site look logged out.
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = async (attempt: number) => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include", cache: "no-store" });
        if (!alive) return;
        if (res.ok) {
          const data = await res.json().catch(() => null);
          if (data?.user) setUser(data.user);
        } else if (res.status !== 401 && attempt < 3) {
          timer = setTimeout(() => load(attempt + 1), 1500 * (attempt + 1));
          return;
        }
      } catch {
        if (alive && attempt < 3) {
          timer = setTimeout(() => load(attempt + 1), 1500 * (attempt + 1));
          return;
        }
      }
      if (alive) setLoading(false);
    };
    load(0);
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, []);

  return <UserContext.Provider value={{ user, setUser, isLoading: loading }}>{children}</UserContext.Provider>;
}
