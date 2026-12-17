import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { getOrder } from "@/lib/orders";
import { apiText } from "@/lib/i18n/server";
import { REVIEW_MAX, REVIEW_MIN, REVIEW_NAME_MAX, createReview, getReviewForOrder, shortName } from "@/lib/reviews";

type Ctx = { params: Promise<{ id: string }> };

/**
 * The student reviews a completed order: { rating 1–5, content, name? }.
 * Once per order; it shows on the website only after the team publishes it.
 */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  const m = apiText(req);
  const { id } = await params;
  const order = await getOrder(id);
  if (!order || order.user?._id !== user.id || order.deletedAt) {
    return NextResponse.json({ message: m.orderNotFound }, { status: 404 });
  }
  if (order.status !== "completed") return NextResponse.json({ message: m.reviewClosed }, { status: 409 });
  if (await getReviewForOrder(id)) return NextResponse.json({ message: m.reviewDone }, { status: 409 });

  const b = (await req.json().catch(() => ({}))) as { rating?: unknown; content?: unknown; name?: unknown };
  const rating = Number(b.rating);
  const content = String(b.content ?? "").trim();
  const name = (String(b.name ?? "").trim() || shortName(order.user?.name || order.fullName || "")).slice(0, REVIEW_NAME_MAX);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || content.length < REVIEW_MIN || content.length > REVIEW_MAX || !name) {
    return NextResponse.json({ message: m.reviewInvalid }, { status: 400 });
  }
  const review = await createReview({
    orderId: id,
    userId: user.id,
    name,
    rating,
    content,
    paper: order.paperType,
    level: order.academicLevel,
  });
  if (!review) return NextResponse.json({ message: m.reviewDone }, { status: 409 });
  return NextResponse.json({ rating: review.rating, content: review.content, name: review.name, createdAt: review.createdAt });
});
