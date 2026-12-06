import mongoose, { Schema, models } from "mongoose";

const OrderSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // guest orders allowed
    },

    fullName: String,
    email: String,
    whatsapp: String,

    service: String,
    packageType: String,
    wordCount: Number,
    deadline: Date,
    budget: Number,

    academicLevel: String,
    language: String,
    subject: String,
    paperType: String,
    references: Number,
    citationStyle: String,
    writerTier: String,
    assignedWriter: String,

    description: String,

    attachments: [
      {
        url: String,
        public_id: String,
        filename: String,
      },
    ],

    // Finished files uploaded by the team; the student downloads them from
    // their profile once the order is completed.
    deliverables: [
      {
        url: String,
        public_id: String,
        filename: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],

    status: {
      type: String,
      enum: ["pending", "in-progress", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default models.Order || mongoose.model("Order", OrderSchema);
