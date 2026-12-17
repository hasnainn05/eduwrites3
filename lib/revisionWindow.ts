// How long a student can ask for a free revision after a delivery, by the
// size of the order (pages of 275 words, as priced). Shared by the profile,
// the delivery email, the admin panel and the automatic completion
// (lib/autoComplete.ts): a delivered order with no revision request is
// marked completed once its window has passed.
import { wordsFor } from "@/lib/orderPricing";

export function revisionDays(wordCount?: number) {
  const pages = Math.max(1, Math.round((wordCount || 0) / wordsFor(1)));
  if (pages < 50) return 5;
  if (pages <= 100) return 7;
  return 14;
}

/** When the revision window of the latest delivery ends (ISO), or null without a delivery. */
export function revisionUntil(deliveredAt: string | undefined, wordCount?: number) {
  if (!deliveredAt) return null;
  const t = Date.parse(deliveredAt);
  if (!Number.isFinite(t)) return null;
  return new Date(t + revisionDays(wordCount) * 86_400_000).toISOString();
}

/** The latest delivery of an order (deliveries are oldest first). */
export const lastDeliveryAt = (deliveries?: { createdAt: string }[]) =>
  deliveries?.length ? deliveries[deliveries.length - 1].createdAt : undefined;
