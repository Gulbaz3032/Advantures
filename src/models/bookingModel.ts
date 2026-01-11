import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  user: mongoose.Schema.Types.ObjectId;
  placeName: string;
  description: string;
  image: string;
  price: number;
  status: "booked" | "pending" | "cancel";
  paymentStatus: "unpaid" | "paid" | "refunded";
}

const bookingSchema = new Schema<IBooking>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    placeName: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["booked", "pending", "cancel"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
  },
  { timestamps: true }
);

const bookingModel = mongoose.model<IBooking>("Booking", bookingSchema);
export default bookingModel;
