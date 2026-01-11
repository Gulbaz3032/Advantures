import { Request, Response } from "express";
import userModel from "../models/userModel";
import bookingModel from "../models/bookingModel"

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await userModel.find();
        if(!users) {
           return res.status(404).json(
             {message: "users not found"}
           );
        }
        return res.status(200).json({
            message: "Successfully get the users",
            users
        });

    } catch (error : any) {
        console.log("Failed to get users server error", error);
        return res.status(500).json({
            message: "Failed to get Users, server error",
            error: error.message
        });
    }
}

export const getBookings = async (req: Request, res: Response) => {
    try {
        const bookings = await bookingModel.find();
        if(!bookings) {
            return res.status(404).json({
                message: "No booking is found"
            });
        }
        return res.status(200).json({
            messsage: "successfully get the bookings",
            bookings
        });

    } catch (error : any) {
        console.log("failed to get bookins, server error", error);
        return res.status(500).json({
            message: "Failed to get all bookings, server error",
            error: error.message
        });
    }
}