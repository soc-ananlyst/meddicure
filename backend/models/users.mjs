import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["patient", "doctor", "admin"],
      default: "patient",
    },
    isActive: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Inactive", "Suspended", "Banned"],
      default: "Pending",
    },
    loginAttempts: { type: Number, default: 0 },
    lastLoginAttempt: { type: Date, default: null },
    lastLogin: { type: Date, default: null },
    joined: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

const User = mongoose.models.user || mongoose.model("user", userSchema);
export default User;