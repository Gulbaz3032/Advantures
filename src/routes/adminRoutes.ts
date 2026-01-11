import { Router } from "express";
import { getBookings, getUsers } from "../controllers/AdminController";
import { authMiddleware } from "../middlewares/authMiddlweware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

router.get("/users", authMiddleware, roleMiddleware(["admin"]), getUsers);
router.get("/getbookins", authMiddleware, roleMiddleware(["admin"]), getBookings);

export default router;