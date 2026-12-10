"use client";

import { useEffect, useState } from "react";
import { isStaleBuildError, reloadOnce } from "@/lib/staleReload";

/**
 * Shown when a page crashes. If the cause is an out-of-date page (a newer
 * version of the site is live), it reloads straight away instead.
 */
export default function ErrorScreen({
  error,
  title,
  text,
  button,
}: {
  error: Error & { digest?: string };
  title: string;
  text: string;
  button: string;
}) {
  const [reloading, setReloading] = useState(() => isStaleBuildError(error));
  useEffect(() => {
    console.error(error);
    if (isStaleBuildError(error) && !reloadOnce()) setReloading(false);
  }, [error]);

  if (reloading) return <div className="min-h-[50vh]" aria-busy="true" />;
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="font-serif text-2xl font-medium text-ink">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-6 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft"
      >
        {button}
      </button>
    </div>
  );
}
