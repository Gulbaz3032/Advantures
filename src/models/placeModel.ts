import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPlace extends Document {
  name: string;
  description: string;
  image: string;
  price: number;
}

// Define the schema
const placeSchema: Schema<IPlace> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
  },
  { timestamps: true } // adds createdAt & updatedAt
);


const PlaceModel = mongoose.model<IPlace>("Place", placeSchema);

export default PlaceModel;
