import mongoose, { Document } from "mongoose";

// Define the schema
const guestSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true // Ensure email is unique
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  companyName: {
    type: String,
    required: true
  }
});

// Define the interface for the document
export interface IGuest extends Document {
   email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
  companyName: string;
}

// Create a model using the schema
const GuestModel = mongoose.model<IGuest>("Guest", guestSchema, "Guest");

export default GuestModel;
