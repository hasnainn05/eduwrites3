import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { signupsSince, visitsSince } from "@/lib/traffic";

export const dynamic = "force-dynamic";

/** Admin Overview: sign-ups and website visits since ?from= (ISO; none = all time). */
export const GET = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const raw = req.nextUrl.searchParams.get("from");
  const from = raw && !Number.isNaN(Date.parse(raw)) ? new Date(raw) : null;
  const [s, v] = await Promise.all([
    signupsSince(from ? from.toISOString() : null),
    visitsSince(from ?? new Date(Date.now() - 180 * 86_400_000)),
  ]);
  return NextResponse.json({ ...s, visits: v.hours, visitsError: v.error });
});
