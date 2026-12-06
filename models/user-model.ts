import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: { type: String, required: false },
    provider: {
      type: String,
      enum: ["local", "google", "apple"],
      default: "local",
    },
    avatar: String,
    // Apple's stable user ID ("sub"), for Sign in with Apple.
    appleId: { type: String, index: true, sparse: true },
    role: {
      type: String,
      enum: ["user", "admin", "super_admin"],
      default: "user",
    }
  },
  { timestamps: true }
);

export default models.User || mongoose.model("User", UserSchema);
