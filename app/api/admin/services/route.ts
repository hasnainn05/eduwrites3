import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Service from "@/models/service-model";
import PriceChangeLog from "@/models/price-change-log-model";
import { requireAdmin, forbidden } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seedServices";
import { withTransaction } from "@/lib/withTransaction";
import { slugify } from "@/lib/slug";

// GET /api/admin/services — all non-deleted services (seeds on first open).
export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  await connectDB();
  await ensureSeeded();

  const services = await Service.find()
    .populate("category", "name slug")
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  return NextResponse.json(services);
}

// POST /api/admin/services — create a new service.
export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    await connectDB();
    const body = await req.json();

    if (!body?.name) {
      return NextResponse.json({ message: "Service name is required." }, { status: 400 });
    }

    const slug = slugify(body.slug || body.name);
    const existing = await Service.findOne({ slug });
    if (existing) {
      return NextResponse.json({ message: "A service with this slug already exists." }, { status: 409 });
    }

    const last = await Service.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
    const displayOrder = typeof body.displayOrder === "number"
      ? body.displayOrder
      : ((last as { displayOrder?: number } | null)?.displayOrder ?? -1) + 1;

    const created = await withTransaction(async (session) => {
      const [doc] = await Service.create(
        [
          {
            ...body,
            slug,
            displayOrder,
            createdBy: admin.id,
            updatedBy: admin.id,
          },
        ],
        session ? { session } : {}
      );

      await PriceChangeLog.create(
        [
          {
            service: doc._id,
            serviceName: doc.name,
            changedBy: admin.id,
            changedByName: admin.name,
            changedByEmail: admin.email,
            action: "create",
            before: null,
            after: doc.toObject(),
          },
        ],
        session ? { session } : {}
      );

      return doc;
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Create service error:", error);
    return NextResponse.json({ message: "Failed to create service." }, { status: 500 });
  }
}
