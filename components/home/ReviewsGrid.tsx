"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import { fill } from "@/lib/i18n/format";

interface Review {
  name: string;
  role: string;
  paper: string;
  service?: string;
  rating: number;
  content: string;
}

const INITIAL_VISIBLE = 4;
/** Reviews in the section: published student reviews first, then examples (lib/reviews.ts). */
const SHOWN = 16;

type Published = { name: string; rating: number; content: string; paper: string; level?: string };

export default function ReviewsGrid({
  reviews: examples,
  starsAria,
  moreReviews,
  papers,
  levels,
}: {
  reviews: Review[];
  /** "Rated {n} out of 5" */
  starsAria: string;
  moreReviews: string;
  /** Paper type (as stored on the order) → its name in this language. */
  papers: Record<string, string>;
  /** Academic level value → its name in this language. */
  levels: Record<string, string>;
}) {
  const [expanded, setExpanded] = useState(false);
  // Reviews the team published (Admin → Reviews), newest first. The page is
  // the same for every visitor (cached), so they're loaded here.
  const [real, setReal] = useState<Review[]>([]);
  useEffect(() => {
    let alive = true;
    fetch("/api/reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { reviews?: Published[] } | null) => {
        if (!alive || !d?.reviews?.length) return;
        setReal(
          d.reviews.map((r) => ({
            name: r.name,
            rating: r.rating,
            content: r.content,
            paper: papers[r.paper] ?? r.paper,
            role: (r.level && levels[r.level]) || "",
          })),
        );
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [papers, levels]);
  const reviews = [...real, ...examples].slice(0, SHOWN);
  const visible = expanded ? reviews : reviews.slice(0, INITIAL_VISIBLE);
  const hiddenCount = reviews.length - INITIAL_VISIBLE;

  return (
    <>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {visible.map((t, i) => (
          <figure key={`${i}-${t.name}`} className="flex flex-col rounded-lg border border-border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex gap-0.5" aria-label={fill(starsAria, { n: t.rating })}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    aria-hidden
                    className={i < t.rating ? "fill-gold text-gold" : "text-border"}
                  />
                ))}
              </div>
              {t.paper && <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-ink">{t.paper}</span>}
            </div>
            <blockquote className="mt-4 flex-1 font-serif text-lg italic leading-snug text-ink">
              &ldquo;{t.content}&rdquo;
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4 text-sm">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white"
                aria-hidden
              >
                {t.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <span>
                <span className="block font-semibold text-ink">{t.name}</span>
                {t.role && <span className="text-muted-foreground">{t.role}</span>}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {hiddenCount > 0 && !expanded && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-secondary"
          >
            {moreReviews}
            <ChevronDown size={16} aria-hidden />
          </button>
        </div>
      )}
    </>
  );
}
