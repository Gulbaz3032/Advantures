import { Router } from "express";
import { createPayment, confirmPayment } from "../controllers/PaymentController";
import { authMiddleware } from "../middlewares/authMiddlweware"; // make sure this is imported

const router = Router();

router.post("/pay/:bookingId", authMiddleware, createPayment);
router.post("/confirm/:paymentId", authMiddleware, confirmPayment);

export default router;
