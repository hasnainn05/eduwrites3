import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { listAllOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

/** Admin: every order, newest first. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await listAllOrders());
});
