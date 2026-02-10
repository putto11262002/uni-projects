import { z } from "zod";
import { ApiResponse } from "./api-response";
 
class ErrorResponse<T> extends ApiResponse<T> {
    constructor(error: string, message: string, validation?: z.ZodFormattedError<T>){
        super(undefined, error, message, validation)
    }
}

export default ErrorResponse;