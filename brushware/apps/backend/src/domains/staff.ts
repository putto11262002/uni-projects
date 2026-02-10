import mongoose from "mongoose";
import { IStaff } from "../types/staff";




export const staffSchema = new mongoose.Schema<IStaff>({
  type: {
    type: String,
    required: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  auth: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Auth"
  }
}, { timestamps: true });

const Staff = mongoose.model<IStaff>("Staff", staffSchema);
export default Staff;
