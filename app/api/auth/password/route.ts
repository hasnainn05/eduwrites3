import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getUserFromToken, handle, sessionResponse, unauthorized } from "@/lib/auth";
import { updateUser } from "@/lib/users";
import { passwordRule } from "@/validators/auth";
import { apiText, invalid, requestLang } from "@/lib/i18n/server";
import { sendPasswordChanged } from "@/lib/email";

const schema = z.object({
  currentPassword: z.string().max(128).optional().default(""),
  newPassword: passwordRule,
  scope: z.enum(["user", "admin"]).optional().default("user"),
});

/**
 * Change the signed-in user's password (students and admins). Accounts with
 * a password must confirm it; Google-only accounts can set a first one.
 * Other devices are signed out; this one stays signed in.
 */
export const POST = handle(async (req: Request) => {
  const m = apiText(req);
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: invalid(m, parsed.error.issues) }, { status: 400 });
  }
  const user = await getUserFromToken(parsed.data.scope);
  if (!user) return unauthorized();
  if (user.row.password_hash) {
    const ok = await bcrypt.compare(parsed.data.currentPassword, user.row.password_hash);
    if (!ok) return NextResponse.json({ message: m.currentPasswordWrong }, { status: 400 });
  }
  const updated = await updateUser(user.id, {
    password_hash: await bcrypt.hash(parsed.data.newPassword, 10),
    bumpTokenVersion: true,
  });
  sendPasswordChanged(updated.email, updated.name, requestLang(req)).catch(() => {});
  return sessionResponse(updated, { ok: true });
});
