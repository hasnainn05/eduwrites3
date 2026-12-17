"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { Loader2, Star, Trash2 } from "lucide-react";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { useAdminActivity } from "@/components/admin/AdminActivity";
import { Badge, EmptyState, Panel } from "@/components/admin/ui";
import { leadApi } from "@/lib/adminLeads";
import { levelLabel, orderNo } from "@/lib/adminOrders";
import { cn } from "@/lib/utils";

type Review = {
  _id: string;
  orderId: string;
  name: string;
  rating: number;
  content: string;
  paper: string;
  level: string;
  published: boolean;
  publishedAt: string | null;
  seen: boolean;
  createdAt: string;
};

const SHOWN = 16; // lib/reviews.ts REVIEWS_SHOWN

const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={15} className={i < n ? "fill-amber-400 text-amber-400" : "text-border"} />
      ))}
    </span>
  );
}

/** Student reviews: tick "Show on website" to publish one (newest first on the site). */
export default function ReviewsPage() {
  const [list, setList] = useState<Review[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const isSuper = useAdminAccount().account?.role === "super_admin";
  const activity = useAdminActivity();

  useEffect(() => {
    leadApi<{ reviews: Review[] }>("/api/admin/reviews")
      .then((d) => setList(d.reviews))
      .catch(() => toast.error("Couldn't load reviews. Please refresh."));
  }, [activity]);

  const toggle = async (r: Review) => {
    setBusy(r._id);
    try {
      const u = await leadApi<Review>("/api/admin/reviews", {
        method: "PATCH",
        body: JSON.stringify({ id: r._id, published: !r.published }),
      });
      setList((l) => l?.map((x) => (x._id === r._id ? u : x)) ?? null);
      toast.success(u.published ? "Shown on the website" : "Hidden from the website");
    } catch (e: any) {
      toast.error(e?.message || "Couldn't save");
    }
    setBusy(null);
  };

  const remove = async (r: Review) => {
    if (!confirm(`Delete ${r.name}'s review for good?`)) return;
    setBusy(r._id);
    try {
      await leadApi(`/api/admin/reviews?id=${encodeURIComponent(r._id)}`, { method: "DELETE" });
      setList((l) => l?.filter((x) => x._id !== r._id) ?? null);
      toast.success("Review deleted");
    } catch (e: any) {
      toast.error(e?.message || "Couldn't delete");
    }
    setBusy(null);
  };

  const published = list?.filter((r) => r.published).length ?? 0;

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Reviews</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
          Students can review an order once it&apos;s completed. Tick <strong className="text-ink">Show on website</strong> to
          publish a review: published reviews come first in the reviews section, newest first, and the example reviews fill
          the rest ({SHOWN} in total).
          {list && ` ${published} published · ${Math.max(0, SHOWN - published)} example reviews shown.`}
        </p>
      </div>

      <Panel className="overflow-hidden">
        {list === null ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-muted-foreground" />
          </div>
        ) : list.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No reviews yet"
            description="When a student reviews a completed order, it appears here for you to publish."
          />
        ) : (
          <ul className="divide-y divide-border">
            {list.map((r) => (
              <li key={r._id} className={cn("flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:gap-5 sm:p-5", !r.seen && "bg-amber-50/50")}>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <Stars n={r.rating} />
                    <span className="font-semibold text-ink">{r.name}</span>
                    {!r.seen && <Badge tone="pending">New</Badge>}
                    {r.published && <Badge tone="completed">On website</Badge>}
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink">{r.content}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {date(r.createdAt)} ·{" "}
                    <Link href={`/admin/orders/${r.orderId}`} className="font-semibold text-[#3d5afe] hover:underline">
                      Order {orderNo(r.orderId)}
                    </Link>
                    {r.paper ? ` · ${r.paper}` : ""}
                    {r.level ? ` · ${levelLabel(r.level)}` : ""}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-ink hover:bg-secondary">
                    {busy === r._id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <input
                        type="checkbox"
                        checked={r.published}
                        onChange={() => toggle(r)}
                        className="h-4 w-4 accent-[#3d5afe]"
                      />
                    )}
                    Show on website
                  </label>
                  {isSuper && (
                    <button
                      onClick={() => remove(r)}
                      disabled={busy === r._id}
                      title="Delete review"
                      className="rounded-md p-2 text-muted-foreground hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
