import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "@/lib/auth";

/** Log out of the student site, or of the admin panel with ?scope=admin. */
export async function POST(req: NextRequest) {
  const scope = req.nextUrl.searchParams.get("scope") === "admin" ? "admin" : "user";
  return clearSession(NextResponse.json({ message: "Logged out" }), scope);
}
