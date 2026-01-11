import userModel from "../models/userModel";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";
import { transporter  } from "../utils/emailSender";

class AuthService {
  async regiser(data: {
    name: string;
    email: string;
    password: string;
    role?: "user" | "admin";
    image: string;
    type: "local" | "international";
    gender: "male" | "female" | "others";
  }) {
    const existingUser = await userModel.findOne({ email: data.email });
    if (existingUser) {
      throw new Error("User already exist with this email");
    }

    const hashPassword = await bcrypt.hash(data.password, 10);
    
    const user = new userModel({
      name: data.name,
      email: data.email,
      password: hashPassword,
      role: data.role || "user",
      image: data.image,
    });

    await user.save();

    return user;
  }

  async login(email: string, password: string) {
    const user = await userModel.findOne({ email });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isMatchPassword = await bcrypt.compare(password, user.password);
    if (!isMatchPassword) {
      throw new Error("Incorrect password");
    }

    const token = generateToken({ id: user._id, role: user.role });
    return { user, token };
  }

  async forgetPassword(email: string) {
    const user = await userModel.findOne({ email });
    if (!user) {
      throw new Error("User not found");
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expire = new Date(Date.now() + 10 * 60 * 1000);

    user.resetOtp = otp;
    user.resetOtpExpires = expire;
    await user.save();

    await transporter.sendMail({
        to: email,
        subject: "Password Reset Opt",
        text: `Your OTP is ${otp}`

    });

    return { message: " OTP is sent successfylly to your email " }

  }

  async verifyOpt (email: string, otp: string) {
    const user = await userModel.findOne({ email });
     if (!user || user.resetOtp !== otp || !user.resetOtpExpires || user.resetOtpExpires < new Date()) {
      throw new Error("Invalid or expired OTP");
    }
    user.isOtpVerified = true;
    user.resetOtp = null;
    user.resetOtpExpires = null;

    await user.save();

    return {message: "OTP verified successfully"}
  }

  async resetPassword(email: string, newPassword: string) {
    const user = await userModel.findOne({ email });
    if(!user || !user.isOtpVerified) {
        throw new Error("OTP Verification required")
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.isOtpVerified = false;
    await user.save();

    return{ message: "Password reset successfully"}

  }

}

export default new AuthService();
