import { NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { listOrdersForUser } from "@/lib/orders";
import { reviewsForOrders } from "@/lib/reviews";

export const dynamic = "force-dynamic";

/** The signed-in student's orders, each with the student's review if they wrote one. */
export const GET = handle(async () => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  const orders = await listOrdersForUser(user.id);
  const reviews = await reviewsForOrders(orders.map((o) => o._id)).catch(() => new Map());
  return NextResponse.json(
    orders.map((o) => {
      const r = reviews.get(o._id);
      return { ...o, review: r ? { rating: r.rating, content: r.content, name: r.name, createdAt: r.createdAt } : undefined };
    }),
  );
});
