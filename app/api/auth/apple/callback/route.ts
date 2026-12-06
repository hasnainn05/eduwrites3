import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/user-model";
import { signToken } from "@/lib/jwt";
import { exchangeAppleCode } from "@/lib/appleAuth";

const fail = (req: NextRequest, code = "apple_failed") =>
  NextResponse.redirect(new URL(`/login?error=${code}`, req.url), 303);

/** Apple posts here (response_mode=form_post) after the user signs in. */
export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    if (form.get("error")) return fail(req, "apple_cancelled"); // user closed the Apple window

    const code = String(form.get("code") ?? "");
    const state = String(form.get("state") ?? "");
    const expected = req.cookies.get("apple_state")?.value;
    if (!code || !state || !expected || state !== expected) return fail(req);

    const apple = await exchangeAppleCode(code);

    // Apple sends the user's name only the very first time they sign in.
    let firstTimeName = "";
    try {
      const u = JSON.parse(String(form.get("user") ?? "null"));
      firstTimeName = [u?.name?.firstName, u?.name?.lastName].filter(Boolean).join(" ").trim();
    } catch {
      /* not the first sign-in */
    }

    await connectDB();
    let user = await User.findOne({ appleId: apple.sub });
    if (!user && apple.email) {
      // An existing account with the same email: link it to this Apple ID.
      user = await User.findOne({ email: apple.email });
      if (user) {
        user.appleId = apple.sub;
        await user.save();
      }
    }
    if (!user) {
      if (!apple.email) return fail(req);
      user = await User.create({
        name: firstTimeName || apple.email.split("@")[0],
        email: apple.email,
        provider: "apple",
        appleId: apple.sub,
        password: null,
      });
    }

    const token = await signToken(user._id.toString());
    const next = req.cookies.get("apple_next")?.value;
    const dest = next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
    // 303 turns Apple's POST into a normal GET of the destination page.
    const res = NextResponse.redirect(new URL(dest, req.url), 303);
    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax", // must survive the redirect that started on appleid.apple.com
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    res.cookies.delete("apple_state");
    res.cookies.delete("apple_next");
    return res;
  } catch (e) {
    console.error("Apple sign-in failed:", e);
    return fail(req);
  }
}
