import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import ServiceCategory from "@/models/service-category-model";
import Service from "@/models/service-model";
import { requireAdmin, forbidden } from "@/lib/auth";
import { slugify } from "@/lib/slug";

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { id } = await context.params;
    await connectDB();
    const body = await req.json();

    const updates: Record<string, unknown> = {};
    for (const key of ["name", "description", "displayOrder", "isActive"]) {
      if (key in body) updates[key] = body[key];
    }
    if (typeof body.slug === "string") {
      const slug = slugify(body.slug);
      const clash = await ServiceCategory.findOne({ slug, _id: { $ne: id } }).select("_id").lean();
      if (clash) return NextResponse.json({ message: "Slug already in use." }, { status: 409 });
      updates.slug = slug;
    }

    const updated = await ServiceCategory.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) return NextResponse.json({ message: "Category not found." }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update category error:", error);
    return NextResponse.json({ message: "Failed to update category." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { id } = await context.params;
    const confirm = new URL(req.url).searchParams.get("confirm") === "true";
    if (!confirm) {
      return NextResponse.json({ message: "Confirmation required. Pass ?confirm=true." }, { status: 428 });
    }

    await connectDB();
    const inUse = await Service.countDocuments({ category: id });
    if (inUse > 0) {
      return NextResponse.json(
        { message: `Cannot delete: ${inUse} service(s) use this category. Reassign them first.` },
        { status: 409 }
      );
    }

    const deleted = await ServiceCategory.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ message: "Category not found." }, { status: 404 });
    return NextResponse.json({ message: "Category deleted." });
  } catch (error) {
    console.error("Delete category error:", error);
    return NextResponse.json({ message: "Failed to delete category." }, { status: 500 });
  }
}
