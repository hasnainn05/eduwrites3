import mongoose, { Schema, models } from "mongoose";

const ServiceCategorySchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.ServiceCategory ||
  mongoose.model("ServiceCategory", ServiceCategorySchema);
