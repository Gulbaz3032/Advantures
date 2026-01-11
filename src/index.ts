import express from "express";
import mongoose  from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import { dbConnect } from "./utils/db";
import authRoute from "./routes/authRoute"
import adminRoutes from "./routes/adminRoutes";
import bookingRoutes from "./routes/bookingRoutes";
import paymentRoutes from "./routes/paymentRoutes";

const app = express();
app.use(express.json());
const PORT = process.env.PORT as string

dbConnect();

app.use("/uploads", express.static("uploads"));


app.use("/api/auth", authRoute);
app.use("/api/admin", adminRoutes);

app.use("/api/booking", bookingRoutes);
app.use("/api/payments", paymentRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

