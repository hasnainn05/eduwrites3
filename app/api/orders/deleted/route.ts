import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { listDeletedOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

/** Admin: orders waiting in "Deleted orders". Expired ones are removed first. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await listDeletedOrders());
});
