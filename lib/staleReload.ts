// After a new deploy, a page that was opened earlier still points at the old
// build's code files, which no longer exist. Moving to a page it hasn't
// loaded yet then fails with "Loading chunk … failed" and Next.js shows
// "Application error". These helpers spot that case and reload the page
// once, which loads the new version. A short guard stops a reload loop if
// the files really are missing.

const KEY = "eduwrites-stale-reload";
const GUARD_MS = 30_000;

/** Does this error mean the page's code is out of date (a newer deploy is live)? */
export function isStaleBuildError(err: unknown): boolean {
  const e = err as { name?: string; message?: string } | null;
  const text = `${e?.name ?? ""} ${e?.message ?? String(err ?? "")}`;
  return /ChunkLoadError|Loading (CSS )?chunk [\w/-]+ failed|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|_next\/static\/.*(failed|404)/i.test(
    text,
  );
}

/** Reload the page, unless we already did so in the last 30 seconds. Returns whether it reloaded. */
export function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last < GUARD_MS) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    // Storage blocked: still reload; the browser stops a tight loop itself.
  }
  window.location.reload();
  return true;
}
