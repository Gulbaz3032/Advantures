import bookingModel from "../models/bookingModel";
import paymentModel from "../models/paymentModel";
import { IBooking } from "../models/bookingModel";

class paymentServices {
    async createPayment (userId: string, bookingId: string, method: "stripe" | "paypal" | "cod") {
         const booking = await bookingModel.findById(bookingId);
         if(!booking) {
            throw new Error("Booking not found");
         }

         const payment = await paymentModel.create({
            booking: bookingId,
            user: userId,
            amount: booking.price,
            method,
            status: method === "cod" ? "completed" : "pending",
         });

         if(method === "cod"){
            booking.paymentStatus = "paid";
            await booking.save();
         }

         return payment
    }

    async confirmPayment (paymentId: string, transactionId: string) {
        const payment = await paymentModel.findById(paymentId).populate<{ booking: IBooking }>("booking");
        if(!payment) {
            throw new Error("Payment not found");
        }

        payment.status = "completed";
        payment.transactionId = transactionId;
        await payment.save();

        if (payment.booking) {
      await bookingModel.findByIdAndUpdate(payment.booking._id, {
        paymentStatus: "paid",
      });
    }
        return payment

    }

}

export default new paymentServices();