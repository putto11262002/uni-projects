import { z } from "zod";

class ValidationException<T> extends Error {
    validation: z.ZodFormattedError<T>
    constructor(validation: z.ZodFormattedError<T>, message?: string){
        super(message || "Invalid data")
        this.validation = validation;
        this.name = "ValidationException"
    }
}

export default ValidationException