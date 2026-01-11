import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddlweware";

export const roleMiddleware = (roles: Array<"admin" | "user">) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if(!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Forbidden: Access denied",
            });
        }
        next();
    }
}