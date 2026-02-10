import mongoose from "mongoose";


export interface ICustomer  {
    role: string;
    email: string;
    contactName: string;
    phoneNumber: string;
    companyName: string;
    address: string;
    region: string;
    city: string;
    postCode: string;
    auth: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
  }