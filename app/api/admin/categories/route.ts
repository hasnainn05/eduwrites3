import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import ServiceCategory from "@/models/service-category-model";
import { requireAdmin, forbidden } from "@/lib/auth";
import { slugify } from "@/lib/slug";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  await connectDB();
  const categories = await ServiceCategory.find().sort({ displayOrder: 1, name: 1 }).lean();
  return NextResponse.json(categories);
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    await connectDB();
    const body = await req.json();
    if (!body?.name) return NextResponse.json({ message: "Name is required." }, { status: 400 });

    const slug = slugify(body.slug || body.name);
    const exists = await ServiceCategory.findOne({ slug }).lean();
    if (exists) return NextResponse.json({ message: "Category slug already exists." }, { status: 409 });

    const last = await ServiceCategory.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
    const created = await ServiceCategory.create({
      name: body.name,
      slug,
      description: body.description,
      displayOrder:
        typeof body.displayOrder === "number"
          ? body.displayOrder
          : ((last as { displayOrder?: number } | null)?.displayOrder ?? -1) + 1,
      isActive: body.isActive ?? true,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json({ message: "Failed to create category." }, { status: 500 });
  }
}
