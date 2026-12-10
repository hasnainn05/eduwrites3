"use client";

import { useEffect } from "react";
import { isStaleBuildError, reloadOnce } from "@/lib/staleReload";

/**
 * Reloads the page when it fails to load a code or style file of the site
 * (the page was opened before a new version went live). Renders nothing.
 */
export default function StaleReload() {
  useEffect(() => {
    // A <script> or stylesheet from /_next/static/ that fails to load. Files
    // the browser only fetches ahead of time (preload/prefetch) are ignored,
    // so a page someone is typing on is never reloaded for those.
    const onError = (ev: Event) => {
      const el = ev.target;
      let url = "";
      if (el instanceof HTMLScriptElement) url = el.src;
      else if (el instanceof HTMLLinkElement && el.rel === "stylesheet") url = el.href;
      if (url.includes("/_next/static/")) reloadOnce();
    };
    // A dynamic import that fails (Next.js loads page code this way).
    const onRejection = (ev: PromiseRejectionEvent) => {
      if (isStaleBuildError(ev.reason)) reloadOnce();
    };
    window.addEventListener("error", onError, true);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError, true);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  return null;
}
