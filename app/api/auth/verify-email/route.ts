import { NextResponse } from "next/server";
import { z } from "zod";
import { getUserFromToken, handle, sessionResponse, unauthorized } from "@/lib/auth";
import { checkVerifyCode } from "@/lib/authTokens";
import { apiText, invalid } from "@/lib/i18n/server";
import { applySuperAdmin, updateUser } from "@/lib/users";

const schema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code from the email."),
});

/** Confirm the signed-in user's email with the 6-digit code we sent. */
export const POST = handle(async (req: Request) => {
  const m = apiText(req);
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  if (user.emailVerified) return sessionResponse(user.row);

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: invalid(m, parsed.error.issues) }, { status: 400 });
  }
  const result = await checkVerifyCode(user.id, parsed.data.code);
  if (result === "wrong") {
    return NextResponse.json({ message: m.codeWrong }, { status: 400 });
  }
  if (result === "expired") {
    return NextResponse.json(
      { message: m.codeExpired, expired: true },
      { status: 400 },
    );
  }
  const verified = await applySuperAdmin(await updateUser(user.id, { email_verified: 1 }));
  return sessionResponse(verified);
});
