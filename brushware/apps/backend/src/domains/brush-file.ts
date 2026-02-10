import mongoose from "mongoose";
import { IBrushFile } from "../types/brush-file";

const brushFileSchema = new mongoose.Schema<IBrushFile>({
    group: {
        type: String,
    },
    key: {
        type: String
    },
    url: {
        type: String,
        required: true,
    },
    mimetype: {
        type: String,
        required: true
    },
    brush: {
        type: String,
    },
    main: {
        type: Boolean,
        default: false
    }
}, {timestamps: true})


const BrushFile = mongoose.model<IBrushFile>('BrushFile', brushFileSchema)

export default BrushFile;