import { NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { listOrdersForUser } from "@/lib/orders";

export const dynamic = "force-dynamic";

/** The signed-in student's orders. */
export const GET = handle(async () => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  return NextResponse.json(await listOrdersForUser(user.id));
});
