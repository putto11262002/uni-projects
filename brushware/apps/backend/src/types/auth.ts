import mongoose from "mongoose";


export interface IAuth {
    _id: mongoose.Types.ObjectId;
    resourceId: mongoose.Types.ObjectId;
    resourceType: string;
    isLoggedOut?: boolean;
    credentials: {
      key: string;
      secret: string;
      name: string;
    }[];
    role: string;
    createdAt: Date;
    updatedAt: Date;
  }
  

  export interface IJwtPayload {
      subject: string; // The user ID or subject stored in the token
  }
  