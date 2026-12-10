import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Error 404</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-ink">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          Sorry, we couldn&apos;t find that page. It may have moved, or the link may be wrong.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink-soft"
          >
            <ArrowLeft size={16} aria-hidden /> Back to home
          </Link>
          <Link
            href="/order"
            className="inline-flex items-center justify-center rounded-md bg-[#ff6d1b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#f05f0e]"
          >
            Place an order
          </Link>
        </div>
      </div>
    </div>
  );
}
