import { NextResponse } from "next/server";
import { z } from "zod";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getTemplates, saveTemplates } from "@/lib/leads";

export const dynamic = "force-dynamic";

export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await getTemplates());
});

const schema = z.object({
  whatsapp: z.string().max(2000),
  email: z
    .array(
      z.object({
        id: z.string().min(1).max(60),
        name: z.string().trim().min(1).max(80),
        subject: z.string().trim().min(1).max(200),
        body: z.string().trim().min(1).max(10000),
      }),
    )
    .max(30),
});

/** Admin: save the email and WhatsApp message templates. */
export const PUT = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: "Each template needs a name, a subject and a message." }, { status: 400 });
  }
  await saveTemplates(parsed.data, admin.email);
  return NextResponse.json(parsed.data);
});
