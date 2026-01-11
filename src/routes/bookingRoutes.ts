import { Router } from "express";
import { bookPlace, getUserBookings } from "../controllers/BookingController";

const router = Router();

router.post("/book", bookPlace);
router.get("/getbooking", getUserBookings);

export default router