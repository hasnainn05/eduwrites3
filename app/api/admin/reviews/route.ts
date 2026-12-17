import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { deleteReview, listReviews, markReviewsSeen, setReviewPublished } from "@/lib/reviews";

export const dynamic = "force-dynamic";

/** Admin → Reviews: every review, newest first. Opening the page marks them seen. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  const reviews = await listReviews();
  await markReviewsSeen();
  return NextResponse.json({ reviews });
});

/** Show a review on the website, or hide it: { id, published }. */
export const PATCH = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { id?: unknown; published?: unknown };
  if (typeof b.id !== "string" || typeof b.published !== "boolean") {
    return NextResponse.json({ message: "id and published are required" }, { status: 400 });
  }
  const review = await setReviewPublished(b.id, b.published);
  if (!review) return NextResponse.json({ message: "Review not found" }, { status: 404 });
  return NextResponse.json(review);
});

/** Delete a review for good (super admin only, like every delete). */
export const DELETE = handle(async (req: NextRequest) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) return forbidden();
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!id) return NextResponse.json({ message: "id is required" }, { status: 400 });
  await deleteReview(id);
  return NextResponse.json({ ok: true });
});
