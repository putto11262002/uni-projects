// import mongoose from "mongoose";

// export interface IUser extends mongoose.Document {
//   _id: mongoose.Types.ObjectId;
//   email: string;
//   password: string;
//   userType: "staff" | "customer";
//   role: string;
//   createdAt: Date;
//   updatedAt: Date;
// }

// const userSchema = new mongoose.Schema<IUser>(
//   {
//     email: {
//       type: String,
//       required: true,
//       index: true,
//       unique: true,
//     },
//     password: {
//       type: String,
//       required: true,
//     },
//     userType: {
//       type: String,
//       required: true,
//       enum: ["staff", "customer"],
//     },
//     role: {
//       type: String,
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// export const User = mongoose.model<IUser>("User", userSchema);
