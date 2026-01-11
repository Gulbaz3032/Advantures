import { Request, Response } from "express";
import PaymentServices from "../services/PaymentServices";
import { AuthRequest } from "../middlewares/authMiddlweware";


export const createPayment = async (req: AuthRequest, res: Response) => {
    try {
        const { method } = req.body;
        const { bookingId } = req.body;
        const payment = await PaymentServices.createPayment(req.user!.id, bookingId, method);
            return res.status(201).json({
                message: "Payment created successfully",
                payment
            })
        
    } catch (error : any) {
        console.log("Failed to create payment, server error", error);
        return res.status(500).json({
            message: "Failed to create payment, server error",
            error: error.message
        });
    }
}

export const confirmPayment = async (req: AuthRequest, res: Response) => {
    try {
        const { paymentId } = req.body;
        const { transactionId } = req.body;
        const payment = await PaymentServices.confirmPayment(paymentId, transactionId);
        return res.status(200).json({
            message: "payment confirmed",
            payment
        })
    } catch (error: any) {
        console.log("failed to confirm payment, server error", error);
        return res.status(500).json({
            message: "failed to confirm payment, server errror",
            error: error.message
        });
    }
}