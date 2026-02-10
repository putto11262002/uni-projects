import {z} from "zod"
export class ApiResponse<T> {
    data: T | T[]  | undefined;
    error: string | undefined;
    message: string | undefined;
    validation: z.ZodFormattedError<T> | undefined

    constructor(data: T |T[] | undefined, error: string | undefined, message: string | undefined, validation: z.ZodFormattedError<T> | undefined){
        this.data = data
        this.error = error
        this.message = message
        this.validation = validation;
    }
}