import { Request, Response } from "express";
import BookingService from "../services/BookingService";
import PlaceModel from "../models/placeModel";

export const bookPlace = async (req: Request, res: Response) => {
    try {
        const { userId, placeId } = req.body;
        const result = await BookingService.bookplace(userId, placeId);
        return res.status(201).json({
            message: "Booking created successfully, waiting for the payments",
            result,
            success: true
        });
        
    } catch (error: any) {
        console.log("Failed to book place, Server error", error);
        return res.status(500).json({
            message: "Failed to book place, Server error",
            error: error.message
        });
    }
}

export const getUserBookings = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const result = await BookingService.getUserBookings(userId);
        if(!result) {
            return res.status(404).json({
                message: "Bookings not found"
            });
        }

        return res.status(200).json({
            message: "successfully get the bookings",
            result,
            success: true
        });
    } catch (error: any) {
        console.log("failed to get bookings, server error", error);
        return res.status(500).json({
            message: "Failed to get bookings, server error",
            error: error.message
        });
    }
}