"use client";
import { ReactNode, useEffect, useState } from "react";
import { UserContext, type TUser } from "./UserContext";

export default function UserContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me", { credentials: "include", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (alive && data?.user) setUser(data.user);
      })
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, isLoading: loading }}>{children}</UserContext.Provider>
  );
}
