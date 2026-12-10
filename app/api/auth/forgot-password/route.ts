import { NextResponse } from "next/server";
import { z } from "zod";
import { handle } from "@/lib/auth";
import { findUserByEmail } from "@/lib/users";
import { issueToken, secondsSinceLast } from "@/lib/authTokens";
import { apiText, invalid, requestLang } from "@/lib/i18n/server";
import { appUrl, sendPasswordReset } from "@/lib/email";
import { localePath } from "@/lib/i18n/config";

const schema = z.object({ email: z.string().trim().toLowerCase().email("Enter a valid email address.") });

/**
 * Email a password-reset link. The reply is the same whether or not the
 * email has an account, so this can't be used to find out who is registered.
 */
export const POST = handle(async (req: Request) => {
  const m = apiText(req);
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: invalid(m, parsed.error.issues) }, { status: 400 });
  }
  const user = await findUserByEmail(parsed.data.email);
  if (user) {
    const since = await secondsSinceLast(user.id, "reset");
    if (since === null || since >= 60) {
      const { secret, minutes } = await issueToken(user.id, "reset");
      const lang = requestLang(req);
      const link = `${appUrl(req)}${localePath(lang, "/reset-password")}?token=${secret}`;
      await sendPasswordReset(user.email, user.name, link, minutes, lang);
    }
  }
  return NextResponse.json({ ok: true });
});
