import mongoose from "mongoose"

export interface IStaff extends mongoose.Document {
    type: string,
    firstName: string;
    lastName: string;
    email: string;
    auth: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;

  }
  