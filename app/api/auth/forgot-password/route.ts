import { NextResponse } from "next/server";
import { z } from "zod";
import { handle } from "@/lib/auth";
import { findUserByEmail } from "@/lib/users";
import { issueToken, secondsSinceLast } from "@/lib/authTokens";
import { appUrl, sendPasswordReset } from "@/lib/email";

const schema = z.object({ email: z.string().trim().toLowerCase().email("Enter a valid email address.") });

/**
 * Email a password-reset link. The reply is the same whether or not the
 * email has an account, so this can't be used to find out who is registered.
 */
export const POST = handle(async (req: Request) => {
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message }, { status: 400 });
  }
  const user = await findUserByEmail(parsed.data.email);
  if (user) {
    const since = await secondsSinceLast(user.id, "reset");
    if (since === null || since >= 60) {
      const { secret, minutes } = await issueToken(user.id, "reset");
      const link = `${appUrl(req)}/reset-password?token=${secret}`;
      await sendPasswordReset(user.email, user.name, link, minutes);
    }
  }
  return NextResponse.json({ ok: true });
});
