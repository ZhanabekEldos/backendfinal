import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, minlength: 3, maxlength: 30, unique: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    passwordHash: { type: String, required: true },

    // RBAC roles
    role: { type: String, enum: ["user", "admin", "moderator", "premium"], default: "user" }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
