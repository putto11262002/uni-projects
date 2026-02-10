import mongoose, { Document, Schema } from "mongoose";

export interface AuthFields {
  email: string;
  password: string;
  isLoggedOut?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AuthDocument extends AuthFields, Document {}

const authSchema = new Schema<AuthDocument>(
  {
    email: { type: String, required: true },
    password: { type: String, required: true },
    isLoggedOut: { type: Boolean },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

const AuthModel = mongoose.model<AuthDocument>("Auth", authSchema);

export default AuthModel;
