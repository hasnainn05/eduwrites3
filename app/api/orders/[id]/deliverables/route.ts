import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/order-model";
import cloudinary from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/auth";

const MAX_FILE_MB = 25;

/** Admin uploads a finished file for an order (multipart field "file"). */
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file || typeof file === "string") {
      return NextResponse.json({ message: "No file uploaded" }, { status: 400 });
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      return NextResponse.json(
        { message: `Files must be ${MAX_FILE_MB} MB or smaller` },
        { status: 400 },
      );
    }

    await connectDB();
    const exists = await Order.exists({ _id: id });
    if (!exists) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadRes = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `deliverables/${id}`,
            resource_type: "raw",
            public_id: file.name.trim(),
          },
          (err, result) => (err ? reject(err) : resolve(result)),
        )
        .end(buffer);
    });

    const order = await Order.findByIdAndUpdate(
      id,
      {
        $push: {
          deliverables: {
            url: uploadRes.secure_url,
            public_id: uploadRes.public_id,
            filename: file.name,
            uploadedAt: new Date(),
          },
        },
      },
      { new: true },
    );

    return NextResponse.json(order);
  } catch (error) {
    console.error("Upload deliverable error:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
