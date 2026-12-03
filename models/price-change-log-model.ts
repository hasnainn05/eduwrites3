import mongoose, { Schema, models } from "mongoose";

/**
 * Immutable audit trail of every change to a service's pricing or lifecycle.
 * One row is written (inside the same transaction as the change) each time a
 * service is created, edited, has its prices updated, is archived or deleted —
 * recording who did it, when, and the before/after snapshot.
 */
const PriceChangeLogSchema = new Schema(
  {
    service: { type: Schema.Types.ObjectId, ref: "Service" },
    serviceName: String,

    changedBy: { type: Schema.Types.ObjectId, ref: "User" },
    changedByName: String,
    changedByEmail: String,

    action: {
      type: String,
      enum: [
        "create",
        "update",
        "pricing-update",
        "archive",
        "unarchive",
        "delete",
        "status-change",
      ],
      default: "update",
    },

    before: Schema.Types.Mixed,
    after: Schema.Types.Mixed,
    note: String,
  },
  { timestamps: true }
);

export default models.PriceChangeLog ||
  mongoose.model("PriceChangeLog", PriceChangeLogSchema);
