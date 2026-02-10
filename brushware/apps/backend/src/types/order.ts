import mongoose from "mongoose";
import { ISpecification } from "./specification";

interface IBaseSpecification {
  comment?: string;
  attributes?: Record<string, unknown>; 
}

export interface IOrder {
  _id: mongoose.Types.ObjectId;
  customer: mongoose.Types.ObjectId;
  specification: ISpecification;
  purpose?: string;
  quantity?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateOrder  {
  specification: IBaseSpecification;
  purpose?: string;
  quantity?: number;
}
