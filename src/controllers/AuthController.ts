import { Request, Response } from "express";
import AuthService from "../services/AuthService";

export const register = async (req: Request, res: Response) => {
  try {
    const data = {
      ...req.body,
      image: req.file ? req.file.filename : null,
    };
    const result = await AuthService.regiser(data);
    return res.status(201).json({
      message: "User registered successfully",
      result,
    });
  } catch (error: any) {
    console.log("Failed to register user", error);
    return res.status(500).json({
      message: "Failed to register, Server error",
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    return res.status(200).json({
      message: "User login successfully",
      result,
    });
  } catch (error) {
    console.log("Failed to login, Server error", error);
    return res.status(500).json({
      message: "Failed to login, Server error",
    });
  }
};

export const forgetPassword = async (req: Request, res: Response) => {
    try{
        const { email } = req.body;
        const result = await AuthService.forgetPassword(email);
        return res.status(200).json({
            message: "Successfully Forget Passwod",
            result
        });

    } catch (error: any) {
        console.log("Failed to foget password, server error", error);
        return res.status(500).json(500).json({
            message: "failed to forget password, server error",
            error: error.message
        });
    }
}

export const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;
        const result = await AuthService.verifyOpt(email, otp);
        return res.status(200).json({
            message: "Successfully verified oth",
            result
        });

    } catch (error : any) {
        console.log("Failed to verify otp, server error", error);
        return res.status(500).json({
            message: "Server error failed to vefiyotp",
            error: error.message
        });
    }
}

export const resetPassword = async (req: Request, res: Response) => {
    try{
        const { email, newPassword } = req.body;
        const result = await AuthService.resetPassword(email, newPassword);
        return res.status(200).json({
            message: "Successfully reset password",
            result
        })
    } catch (error: any) {
        console.log("server error, reset password failed", error);
        return res.status(500).json({
            message: "failed to reset passwrod, server error",
            error: error.message
        });
    }
}
