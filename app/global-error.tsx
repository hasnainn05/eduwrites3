"use client";

// Last-resort error page (the whole layout failed). Plain HTML, English only,
// since the site's layout and translations may be what broke.
import { useEffect } from "react";
import { isStaleBuildError, reloadOnce } from "@/lib/staleReload";

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
    if (isStaleBuildError(error)) reloadOnce();
  }, [error]);
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#fff", color: "#0f172a" }}>
        <div style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 600 }}>Something went wrong</h1>
          <p style={{ color: "#64748b", fontSize: 14 }}>Please reload the page.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ marginTop: 16, padding: "10px 20px", borderRadius: 6, border: 0, background: "#0f172a", color: "#fff", fontWeight: 600, cursor: "pointer" }}
          >
            Reload page
          </button>
        </div>
      </body>
    </html>
  );
}
