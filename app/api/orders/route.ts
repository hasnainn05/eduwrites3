import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/order-model";
import cloudinary from "@/lib/cloudinary";
import { getUserFromToken } from "@/lib/auth";
import { getPrices } from "@/lib/pricingStore";
import {
  WORDS_PER_PAGE,
  calculatePrice,
  deadlineFactorForHours,
  type OrderType,
} from "@/lib/orderPricing";

export async function POST(req: Request) {
  await connectDB();

  const formData = await req.formData();
  const file = formData.get("attachment") as File | null;

  let uploadedFile = null;

  if (file) {
    const buffer = Buffer.from(await file.arrayBuffer());

    const originalName = file.name;                    // e.g. "invoice 2025.pdf"
    const safeName = originalName.trim();              // or add more sanitization if needed

    const uploadRes = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "orders",
            resource_type: "raw",
            public_id: safeName,                       // MUST include .pdf
            // Do NOT set format here — it's ignored for raw
          },
          (err, result) => {
            if (err) reject(err);
            resolve(result);
          }
        )
        .end(buffer);
    });

    uploadedFile = {
      url: uploadRes.secure_url,
      public_id: uploadRes.public_id,
      filename: file.name,
    };
  }

  const user = await getUserFromToken();

  // Recompute the price on the server — never trust a price sent by the
  // browser. We rebuild the inputs from the submitted order and run the same
  // shared pricing function the calculator uses.
  const orderType: OrderType =
    formData.get("orderType") === "editing" ? "editing" : "writing";
  const academicLevel = String(formData.get("academicLevel") || "undergraduate");
  const singleSpaced = formData.get("singleSpaced") === "true";
  const wordCount = Number(formData.get("wordCount")) || 0;
  const writerTier = String(formData.get("writerTier") || "standard");
  const references = Number(formData.get("references")) || 0;
  const citationStyle = String(formData.get("citationStyle") || "any");

  const deadlineRaw = formData.get("deadline");
  const deadlineDate = deadlineRaw ? new Date(String(deadlineRaw)) : null;
  const hoursLeft = deadlineDate
    ? Math.max((deadlineDate.getTime() - Date.now()) / 3_600_000, 1)
    : 168;
  const perPageWords = WORDS_PER_PAGE * (singleSpaced ? 2 : 1);
  const pages = Math.max(1, Math.round(wordCount / perPageWords) || 1);
  const { prices } = await getPrices();
  const { price } = calculatePrice({
    type: orderType,
    level: academicLevel,
    pages,
    singleSpaced,
    deadlineFactor: deadlineFactorForHours(hoursLeft),
    writerTier,
    prices,
  });

  const order = await Order.create({
    user: user?.id,
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    whatsapp: formData.get("whatsapp"),
    service: formData.get("serviceType"),
    packageType: formData.get("packageType"),
    wordCount,
    deadline: formData.get("deadline"),
    budget: price,
    academicLevel,
    language: formData.get("language"),
    subject: formData.get("subject"),
    paperType: formData.get("paperType"),
    references,
    citationStyle,
    writerTier,
    description: formData.get("description"),
    attachments: uploadedFile ? [uploadedFile] : [],
  });

  return NextResponse.json(order, { status: 201 });
}
