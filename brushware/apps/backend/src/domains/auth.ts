import mongoose from "mongoose";
import { IAuth } from "../types/auth";

const credentialSchema = new mongoose.Schema<IAuth["credentials"][0]>({
  key: {
    type: String,
    required: true,
    index: true
  },
  secret: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  }
});

const authSchema = new mongoose.Schema<IAuth>(
  {
    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true
    },
    resourceType: {
      type: String,
      required: true
    },
    credentials: [credentialSchema],
    isLoggedOut: {
      type: Boolean,
      default: false
    },
    role: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export const Auth = mongoose.model<IAuth>("Auth", authSchema);
