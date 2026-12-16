import { NextResponse } from "next/server";
import { requireAdmin, forbidden, handle } from "@/lib/auth";
import { getDB, newId, nowIso } from "@/lib/db";
import { getLead } from "@/lib/leads";

// Turn a lead's saved quote into an unpaid order (Admin → Leads → a lead →
// Create unpaid order). It never takes a payment or sends anything: the team
// shares the payment step with the student themselves.
export const POST = handle(async (_req: Request, ctx: {params:Promise<{id:string}>}) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const { id } = await ctx.params;
  const lead = await getLead(id);
  if (!lead) return NextResponse.json({message:"Lead not found"},{status:404});
  if (lead.orderId) return NextResponse.json(lead);
  const d = lead.deal;
  if (!d?.service || !d.words || !d.quote || !d.deadline || Date.parse(d.deadline+"T23:59:59Z") < Date.now() ||
      !lead.email || lead.status === "not_interested")
    return NextResponse.json({message:"Save an email, service, word count, quote and a deadline that hasn't passed first."},{status:400});
  const db = await getDB();
  const oid = newId(), at = nowIso();
  const uid = newId();
  // A single transaction claims the lead first. Concurrent requests cannot create a second order.
  await db.batch([
    db.prepare("UPDATE leads SET order_id=?, status='ordered', follow_up_at=NULL, updated_at=? WHERE id=? AND order_id IS NULL AND updated_at=?")
      .bind(oid,at,id,lead.updatedAt),
    db.prepare(`INSERT OR IGNORE INTO users(id,name,email,role,created_at,updated_at)
      SELECT ?,COALESCE(name,email),email,'user',?,? FROM leads WHERE id=? AND order_id=?`).bind(uid,at,at,id,oid),
    db.prepare(`INSERT INTO orders(id,user_id,full_name,email,whatsapp,service,order_type,word_count,deadline,budget,
      currency,academic_level,language,locale,references_count,status,created_at,updated_at)
      SELECT ?,u.id,COALESCE(l.name,l.email),l.email,l.phone,?,?,?,?,?,?,?,?,?,0,'unpaid',?,?
      FROM leads l JOIN users u ON u.email=l.email WHERE l.id=? AND l.order_id=?`)
      .bind(oid,d.service,d.kind,d.words,d.deadline+"T23:59:59.000Z",d.quote,d.currency,d.level,d.language.toLowerCase(),
        d.language==="French"?"fr":"en",at,at,id,oid),
    db.prepare(`INSERT INTO lead_activities(id,lead_id,type,text,by_email,created_at)
      SELECT ?,id,'order',?,?,? FROM leads WHERE id=? AND order_id=?`)
      .bind(newId(),"Created unpaid order #"+oid.slice(-6).toUpperCase(),admin.email,at,id,oid)
  ]);
  const result = await getLead(id);
  return result?.orderId ? NextResponse.json(result) : NextResponse.json({message:"Lead changed. Reload before converting."},{status:409});
});
