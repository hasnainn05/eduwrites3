import { NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { publicUser } from "@/lib/users";

export const dynamic = "force-dynamic";

export const GET = handle(async () => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  return NextResponse.json({ user: publicUser(user.row) });
});
