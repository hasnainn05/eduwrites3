"use client";

// Admin panel theme (light / dark / follow the device), remembered on this
// device. A small script in the admin layout applies it before the first
// paint, so the page never flashes the wrong colours.
import { useEffect, useState } from "react";

export type AdminTheme = "light" | "dark" | "system";
const KEY = "admin_theme";

export const ADMIN_THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('${KEY}')||'light';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('admin-dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export function readAdminTheme(): AdminTheme {
  try {
    const t = localStorage.getItem(KEY);
    return t === "dark" || t === "system" ? t : "light";
  } catch {
    return "light";
  }
}

function apply(t: AdminTheme) {
  const dark = t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("admin-dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
  window.dispatchEvent(new CustomEvent("admin-theme", { detail: dark }));
}

export function setAdminTheme(t: AdminTheme) {
  try {
    localStorage.setItem(KEY, t);
  } catch {}
  apply(t);
}

/** The chosen theme, and whether dark is showing right now. */
export function useAdminTheme() {
  const [theme, setTheme] = useState<AdminTheme>("light");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const t = readAdminTheme();
    setTheme(t);
    setDark(document.documentElement.classList.contains("admin-dark"));
    const onTheme = (e: Event) => setDark(Boolean((e as CustomEvent).detail));
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => readAdminTheme() === "system" && apply("system");
    window.addEventListener("admin-theme", onTheme);
    mq.addEventListener("change", onSystem);
    return () => {
      window.removeEventListener("admin-theme", onTheme);
      mq.removeEventListener("change", onSystem);
    };
  }, []);
  return {
    theme,
    dark,
    setTheme: (t: AdminTheme) => {
      setTheme(t);
      setAdminTheme(t);
    },
  };
}
