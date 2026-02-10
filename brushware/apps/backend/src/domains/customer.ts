import mongoose from "mongoose";
import { ICustomer } from "../types/customer";


const customerSchema = new mongoose.Schema<ICustomer>(
  {
    email: { type: String, required: true },
    contactName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    companyName: { type: String, required: true },
    address: { type: String, required: true },
    region: { type: String, required: true },
    city: { type: String, required: true },
    postCode: { type: String, required: true },
    auth: { type: mongoose.Schema.Types.ObjectId, ref: "Auth" }
  },
  { timestamps: true }
);

const Customer = mongoose.model<ICustomer>(
  "Customer",
  customerSchema);
export default Customer;
