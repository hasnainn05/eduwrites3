import { NextResponse } from "next/server";
import { z } from "zod";
import { getUserFromToken, handle, sessionResponse, unauthorized } from "@/lib/auth";
import { checkVerifyCode } from "@/lib/authTokens";
import { applySuperAdmin, updateUser } from "@/lib/users";

const schema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code from the email."),
});

/** Confirm the signed-in user's email with the 6-digit code we sent. */
export const POST = handle(async (req: Request) => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  if (user.emailVerified) return sessionResponse(user.row);

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message }, { status: 400 });
  }
  const result = await checkVerifyCode(user.id, parsed.data.code);
  if (result === "wrong") {
    return NextResponse.json({ message: "That code isn't right. Check the email and try again." }, { status: 400 });
  }
  if (result === "expired") {
    return NextResponse.json(
      { message: "This code has expired. Send a new code and try again.", expired: true },
      { status: 400 },
    );
  }
  const verified = await applySuperAdmin(await updateUser(user.id, { email_verified: 1 }));
  return sessionResponse(verified);
});
