import { IOrder } from "../types/order";

import mongoose from "mongoose";
import { ISpecificationDoc, specificationSchema } from "./specification";

const orderSchema = new mongoose.Schema<IOrderDoc, IOrderModel>({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer'
    },
    specification: specificationSchema,
    purpose: {
        type: String
    },
    quantity: {
        type: Number
    }
    
}, {timestamps: true})

interface IOrderDoc extends Omit<IOrder, "_id" | "specifications">, mongoose.Document {    
    specification: ISpecificationDoc
}

interface IOrderModel extends mongoose.Model<IOrderDoc> {}


const Order =  mongoose.model<IOrderDoc, IOrderModel>("Order", orderSchema);


export default Order;