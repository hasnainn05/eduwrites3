import mongoose, { Schema, models } from "mongoose";

// One document (key "default") holding the per-page price table edited in
// Admin > Pricing.
const PricingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    prices: { type: Schema.Types.Mixed, required: true },
    updatedBy: String,
  },
  { timestamps: true },
);

export default models.Pricing || mongoose.model("Pricing", PricingSchema);
