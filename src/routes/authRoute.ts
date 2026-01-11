import { Router } from "express";
import { register, login, forgetPassword, resetPassword, verifyOtp } from "../controllers/AuthController";
import { upload } from "../middlewares/ImageUpload";

const router =  Router();

router.post("/register", upload.single("image"), register);
router.post("/login", login);
router.post("/forget-password", forgetPassword);
router.post("/reset-password", resetPassword);
router.post("/verify-otp", verifyOtp);

export default router;