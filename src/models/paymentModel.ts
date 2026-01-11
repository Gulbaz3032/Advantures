import mongoose, { Document, Schema } from "mongoose";

export interface IPayment extends Document{
    booking: mongoose.Schema.Types.ObjectId;
    user: mongoose.Schema.Types.ObjectId;
    amount: string;
    status: "pending" | "completed" | "failed";
    method: "stripe" | "paypal" | "cod"; // cash on delevery
    transactionId?: string;

}

const paymentSchema = new Schema<IPayment>({
    booking: {
        type: Schema.Types.ObjectId, ref:"Booking", required: true,
    },
    user: {
        type: Schema.Types.ObjectId, 
        ref: "User",
        required: true
    },
    amount: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "completed", "failed"],
         default: "pending"
    },
    method: {
         type: String, 
         enum: ["stripe", "paypal", "cod"],
          default: "stripe" },
    transactionId: {
        type: String
    }
    
},
{ timestamps: true }
);

const paymentModel = mongoose.model<IPayment>("Payment", paymentSchema);
export default paymentModel;