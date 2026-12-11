import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { sendMail, type UploadedFile } from "@/lib/mail";
import { mailError } from "@/lib/mailRoute";

/** Send an email from info@ (new email or reply), with optional attachments. */
export const POST = handle(async (req: NextRequest) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as {
    to?: string;
    name?: string;
    subject?: string;
    body?: string;
    inReplyTo?: string;
    files?: UploadedFile[];
  };
  try {
    const id = await sendMail({
      to: String(b.to ?? ""),
      name: b.name ? String(b.name) : undefined,
      subject: String(b.subject ?? ""),
      body: String(b.body ?? ""),
      inReplyTo: b.inReplyTo ? String(b.inReplyTo).slice(0, 500) : undefined,
      files: Array.isArray(b.files)
        ? b.files
            .filter((f) => f && typeof f.content === "string" && typeof f.name === "string")
            .map((f) => ({ name: f.name, type: String(f.type ?? ""), content: f.content }))
        : [],
      by: admin.email ?? "",
    });
    return NextResponse.json({ id });
  } catch (err) {
    return mailError(err);
  }
});
