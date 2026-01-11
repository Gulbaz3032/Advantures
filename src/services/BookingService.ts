import bookingModel from "../models/bookingModel";
import PlaceModel from "../models/placeModel";

class BookingService {
    
    async bookplace(userId: string, placeId: string) {
        const place = await PlaceModel.findById( placeId );
        if(!place) {
            throw new Error("Place not found")
        }

        const booking = await bookingModel.create({
            user: userId,
            placeName: place.name,
            description: place.description,
            image: place.image,
            price: place.price,
            status: "pending",
            paymentStatus: "unpaid",
        });

        return booking;
    }
    async getUserBookings(userId: string) {
        const bookings = await bookingModel.find({ user: userId}).populate("user", "name email");
        return bookings
    }

}

export default new BookingService();