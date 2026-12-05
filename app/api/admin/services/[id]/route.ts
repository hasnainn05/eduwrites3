import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Service from "@/models/service-model";
import PriceChangeLog from "@/models/price-change-log-model";
import { requireAdmin, forbidden, isSuperAdmin } from "@/lib/auth";
import { withTransaction } from "@/lib/withTransaction";
import { slugify } from "@/lib/slug";

const EDITABLE = [
  "name",
  "slug",
  "description",
  "h1",
  "category",
  "languages",
  "displayOrder",
  "isActive",
  "isVisibleOnSite",
  "isArchived",
  "pricingMethod",
  "currency",
  "pricing",
  "rules",
] as const;

const STATUS_KEYS = new Set(["isActive", "isVisibleOnSite", "isArchived", "displayOrder"]);

// GET /api/admin/services/[id]
export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  const { id } = await context.params;
  await connectDB();
  const service = await Service.findById(id).populate("category", "name slug").lean();
  if (!service) return NextResponse.json({ message: "Service not found." }, { status: 404 });
  return NextResponse.json(service);
}

// PATCH /api/admin/services/[id] — update details, status, pricing or rules.
export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { id } = await context.params;
    await connectDB();

    const current = await Service.findById(id);
    if (!current) return NextResponse.json({ message: "Service not found." }, { status: 404 });

    const body = await req.json();
    const updates: Record<string, unknown> = {};
    for (const key of EDITABLE) {
      if (key in body) updates[key] = body[key];
    }

    if (typeof updates.slug === "string") {
      const slug = slugify(updates.slug as string);
      const clash = await Service.findOne({ slug, _id: { $ne: id } }).select("_id").lean();
      if (clash) return NextResponse.json({ message: "Another service already uses this slug." }, { status: 409 });
      updates.slug = slug;
    }

    const changedKeys = Object.keys(updates);
    if (changedKeys.length === 0) {
      return NextResponse.json({ message: "No changes supplied." }, { status: 400 });
    }

    const action =
      "isArchived" in body
        ? body.isArchived
          ? "archive"
          : "unarchive"
        : "pricing" in body || "rules" in body || "pricingMethod" in body || "currency" in body
          ? "pricing-update"
          : changedKeys.every((k) => STATUS_KEYS.has(k))
            ? "status-change"
            : "update";

    const before = current.toObject();

    const updated = await withTransaction(async (session) => {
      Object.assign(current, updates, { updatedBy: admin.id });
      await current.save(session ? { session } : {});

      await PriceChangeLog.create(
        [
          {
            service: current._id,
            serviceName: current.name,
            changedBy: admin.id,
            changedByName: admin.name,
            changedByEmail: admin.email,
            action,
            before,
            after: current.toObject(),
            note: typeof body.note === "string" ? body.note : undefined,
          },
        ],
        session ? { session } : {}
      );

      return current;
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update service error:", error);
    return NextResponse.json({ message: "Failed to update service." }, { status: 500 });
  }
}

// DELETE /api/admin/services/[id] — archives by default; ?hard=true permanently
// deletes (super admin only). Both require ?confirm=true.
export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { id } = await context.params;
    const url = new URL(req.url);
    const confirm = url.searchParams.get("confirm") === "true";
    const hard = url.searchParams.get("hard") === "true";

    if (!confirm) {
      return NextResponse.json(
        { message: "Confirmation required. Pass ?confirm=true." },
        { status: 428 } // Precondition Required
      );
    }

    await connectDB();
    const current = await Service.findById(id);
    if (!current) return NextResponse.json({ message: "Service not found." }, { status: 404 });

    if (hard) {
      if (!isSuperAdmin(admin.role)) {
        return NextResponse.json(
          { message: "Only a super admin can permanently delete a service. Archive it instead." },
          { status: 403 }
        );
      }
      const before = current.toObject();
      await withTransaction(async (session) => {
        await Service.deleteOne({ _id: id }, session ? { session } : {});
        await PriceChangeLog.create(
          [
            {
              service: current._id,
              serviceName: current.name,
              changedBy: admin.id,
              changedByName: admin.name,
              changedByEmail: admin.email,
              action: "delete",
              before,
              after: null,
            },
          ],
          session ? { session } : {}
        );
      });
      return NextResponse.json({ message: "Service permanently deleted." });
    }

    // Archive (soft delete).
    const before = current.toObject();
    const updated = await withTransaction(async (session) => {
      current.isArchived = true;
      current.isActive = false;
      current.isVisibleOnSite = false;
      current.updatedBy = admin.id;
      await current.save(session ? { session } : {});
      await PriceChangeLog.create(
        [
          {
            service: current._id,
            serviceName: current.name,
            changedBy: admin.id,
            changedByName: admin.name,
            changedByEmail: admin.email,
            action: "archive",
            before,
            after: current.toObject(),
          },
        ],
        session ? { session } : {}
      );
      return current;
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Delete service error:", error);
    return NextResponse.json({ message: "Failed to delete service." }, { status: 500 });
  }
}
