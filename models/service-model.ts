import mongoose, { Schema, models } from "mongoose";
import { PRICING_METHODS } from "@/lib/serviceConstants";

export {
  ACADEMIC_LEVELS,
  ACADEMIC_LEVEL_LABELS,
  PRICING_METHODS,
  PRICING_METHOD_LABELS,
} from "@/lib/serviceConstants";
export type { AcademicLevel, PricingMethod } from "@/lib/serviceConstants";

/** Price for one academic level: a unit rate (per page/word) or fixed amount. */
const LevelPriceSchema = new Schema(
  {
    enabled: { type: Boolean, default: true },
    amount: { type: Number, default: 0 },
  },
  { _id: false }
);

/** Rush-delivery surcharge tied to a deadline window. */
const RushSurchargeSchema = new Schema(
  {
    label: String, // "24 hours"
    hours: Number, // deadline window in hours
    surchargePct: { type: Number, default: 0 }, // +% on the base price
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

/** Volume / general discount. */
const DiscountSchema = new Schema(
  {
    label: String,
    type: { type: String, enum: ["percent", "fixed"], default: "percent" },
    value: { type: Number, default: 0 },
    minQuantity: { type: Number, default: 0 }, // applies at/above this quantity
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

/** Time-boxed promotional pricing. */
const PromoSchema = new Schema(
  {
    active: { type: Boolean, default: false },
    label: String,
    type: { type: String, enum: ["percent", "fixed"], default: "percent" },
    value: { type: Number, default: 0 },
    startsAt: Date,
    endsAt: Date,
  },
  { _id: false }
);

/** Language- or country-specific modifier (+/- %). */
const ModifierSchema = new Schema(
  {
    key: String, // language name, or ISO country code
    label: String,
    modifierPct: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

const ServiceSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: String,
    h1: String,

    category: { type: Schema.Types.ObjectId, ref: "ServiceCategory" },
    languages: { type: [String], default: ["English"] },

    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }, // activate / deactivate
    isVisibleOnSite: { type: Boolean, default: true }, // show on public website
    isArchived: { type: Boolean, default: false }, // soft delete

    pricingMethod: {
      type: String,
      enum: PRICING_METHODS,
      default: "per_page",
    },
    currency: { type: String, default: "USD" },

    pricing: {
      school: { type: LevelPriceSchema, default: () => ({}) },
      undergraduate: { type: LevelPriceSchema, default: () => ({}) },
      masters: { type: LevelPriceSchema, default: () => ({}) },
      phd: { type: LevelPriceSchema, default: () => ({}) },
    },

    rules: {
      minOrderQuantity: { type: Number, default: 1 },
      minPageCount: { type: Number, default: 0 },
      rushSurcharges: { type: [RushSurchargeSchema], default: [] },
      discounts: { type: [DiscountSchema], default: [] },
      promo: { type: PromoSchema, default: () => ({}) },
      languagePricing: { type: [ModifierSchema], default: [] },
      countryPricing: { type: [ModifierSchema], default: [] },
    },

    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default models.Service || mongoose.model("Service", ServiceSchema);
