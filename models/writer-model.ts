import mongoose, { Schema, models } from "mongoose";

// Writers the team can assign to orders (managed in Admin > Settings).
const WriterSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    degree: { type: String, trim: true, default: "" },
    subjects: { type: [String], default: [] },
    email: { type: String, trim: true, lowercase: true, default: "" },
    whatsapp: { type: String, trim: true, default: "" },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default models.Writer || mongoose.model("Writer", WriterSchema);
