
import mongoose from "mongoose";
import { ISpecification } from "../types/specification";

export const specificationSchema = new mongoose.Schema<ISpecification, ISpecificationDoc>({
    attributes: {
        type: Map,
        of: mongoose.Schema.Types.Mixed
    },
    comment: {
        type: String
    },
    baseBrush: {
        type: String,
    },
    
}, {timestamps: true})


export interface ISpecificationDoc extends Omit<ISpecification, "attributes">, Omit<mongoose.Document, "_id"> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    attributes: Map<string, any>
}

