"use client";

// The student's review of a completed order: stars, a few words and the name
// shown with it. Sent once; the team decides whether it goes on the website.
import { useState } from "react";
import { Send, Star } from "lucide-react";
import { toast } from "react-toastify";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import { cn } from "@/lib/utils";

export interface OrderReviewData {
  rating: number;
  content: string;
  name: string;
  createdAt: string;
}

const MIN = 10;
const MAX = 1500;

/** "Sarah Johnson" → "Sarah J." (same as lib/reviews.ts). */
const shortName = (full: string) => {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  return parts.length <= 1 ? parts[0] ?? "" : `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
};

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <span className="flex gap-0.5" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} aria-hidden className={i < n ? "fill-gold text-gold" : "text-border"} />
      ))}
    </span>
  );
}

export function OrderReview({
  orderId,
  review,
  userName,
  onDone,
}: {
  orderId: string;
  review?: OrderReviewData;
  userName: string;
  onDone: (r: OrderReviewData) => void;
}) {
  const { t } = useI18n();
  const p = t.profile;
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [content, setContent] = useState("");
  const [name, setName] = useState(() => shortName(userName));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (review) {
    return (
      <div className="mt-4 rounded-lg bg-secondary/60 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.reviewYours}</p>
          <Stars n={review.rating} label={fill(p.reviewStar, { n: review.rating })} />
        </div>
        <p className="mt-2 whitespace-pre-wrap font-serif text-[15px] italic leading-snug text-ink">&ldquo;{review.content}&rdquo;</p>
        <p className="mt-1.5 text-xs text-muted-foreground">— {review.name}</p>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || content.trim().length < MIN || !name.trim()) return setError(p.reviewTooShort);
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/orders/${orderId}/review`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, content: content.trim(), name: name.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) return setError(data?.message || t.common.tryAgain);
      toast.success(p.reviewThanks);
      onDone(data as OrderReviewData);
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  const shown = hover || rating;
  return (
    <form onSubmit={submit} className="mt-4 rounded-lg border border-gold/40 bg-gold-soft/40 p-4">
      <p className="font-semibold text-ink">{p.reviewTitle}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.reviewPrompt}</p>
      <div className="mt-3 flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={fill(p.reviewStar, { n })}
            onClick={() => setRating(n)}
            onMouseEnter={() => setHover(n)}
            className="rounded p-0.5"
          >
            <Star size={28} aria-hidden className={cn("transition-colors", n <= shown ? "fill-gold text-gold" : "text-border")} />
          </button>
        ))}
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value.slice(0, MAX))}
        rows={4}
        placeholder={p.reviewPlaceholder}
        className="mt-3 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
      />
      <label className="mt-2 block text-xs font-medium text-muted-foreground">
        {p.reviewName}
        <input
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 60))}
          className="mt-1 block w-full max-w-xs rounded-md border border-border bg-white px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
        />
      </label>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="mt-3 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/90 disabled:opacity-60"
      >
        <Send size={15} aria-hidden /> {p.reviewSubmit}
      </button>
    </form>
  );
}
