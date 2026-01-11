import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  image?: string;
  role: "user" | "admin";
  gender: "male" | "female" | "others";
  type: "international" | "local";
  resetOtp?: string | null;
  resetOtpExpires?: Date | null;
  isOtpVerified?: boolean;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "others"],
      default: "male"
    },
    type: {
      type: String,
      enum: ["international", "local"],
      default: "local"
    },
    resetOtp: { type: String, default: null },
    resetOtpExpires: { type: Date, default: null },
    isOtpVerified: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const userModel = mongoose.model<IUser>("User", userSchema);
export default userModel;
