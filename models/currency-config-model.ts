import mongoose, { Schema, models } from "mongoose";

/**
 * Global currency configuration. The business runs on USD for now, but the
 * schema is kept currency-aware so additional currencies (EUR/GBP/CHF/PKR)
 * can be switched on later with no migration: add a row, set `rateToBase`,
 * mark it active.
 */
const CurrencyConfigSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: String,
    symbol: { type: String, default: "$" },
    /** How many units of this currency equal one unit of the base currency. */
    rateToBase: { type: Number, default: 1 },
    isBase: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.CurrencyConfig ||
  mongoose.model("CurrencyConfig", CurrencyConfigSchema);
