import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { handle, sessionResponse } from "@/lib/auth";
import { consumeResetToken } from "@/lib/authTokens";
import { applySuperAdmin, updateUser } from "@/lib/users";
import { apiText, invalid } from "@/lib/i18n/server";
import { passwordRule } from "@/validators/auth";

const schema = z.object({ token: z.string().min(10).max(200), password: passwordRule });

/**
 * Set a new password from a reset link. This also confirms the email (the
 * link came to that inbox), signs out every other session and signs in here.
 */
export const POST = handle(async (req: Request) => {
  const m = apiText(req);
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: invalid(m, parsed.error.issues) }, { status: 400 });
  }
  const userId = await consumeResetToken(parsed.data.token);
  if (!userId) {
    return NextResponse.json(
      { message: m.resetExpired },
      { status: 400 },
    );
  }
  const user = await updateUser(userId, {
    password_hash: await bcrypt.hash(parsed.data.password, 10),
    email_verified: 1,
    bumpTokenVersion: true,
  });
  return sessionResponse(await applySuperAdmin(user));
});
