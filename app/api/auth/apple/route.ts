import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { appleConfigured, appleRedirectUri } from "@/lib/appleAuth";

/** Start "Sign in with Apple". */
export async function GET(req: NextRequest) {
  if (!appleConfigured()) {
    return NextResponse.redirect(new URL("/login?error=apple_unavailable", req.url));
  }

  const state = randomBytes(16).toString("hex");
  const next = req.nextUrl.searchParams.get("next");
  const params = new URLSearchParams({
    client_id: process.env.APPLE_CLIENT_ID!,
    redirect_uri: appleRedirectUri(),
    response_type: "code",
    response_mode: "form_post", // required when asking for name/email
    scope: "name email",
    state,
  });

  const res = NextResponse.redirect(`https://appleid.apple.com/auth/authorize?${params.toString()}`);
  // Apple posts back cross-site, so these cookies must be SameSite=None.
  const opts = { httpOnly: true, secure: true, sameSite: "none" as const, maxAge: 600, path: "/" };
  res.cookies.set("apple_state", state, opts);
  if (next && next.startsWith("/") && !next.startsWith("//")) res.cookies.set("apple_next", next, opts);
  return res;
}
