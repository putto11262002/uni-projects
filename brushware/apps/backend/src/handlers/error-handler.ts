import {  NextFunction, Request, Response } from "express";
import UnauthorizedException from "../utils/exceptions/unauthorized-exception";
import ValidationException from "../utils/exceptions/validation-exception";
import ErrorResponse from "../dtos/error-response";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
) {

  if (err instanceof UnauthorizedException) {
    return res.status(401).json({ error: err.name, message: err.message });
  }

  if (err instanceof ValidationException) {
    return res
      .status(400)
      .json(new ErrorResponse<unknown>(err.name, err.message, err.validation));
  }

  if (err instanceof InvalidArgumentException) {
    return res.status(400).json(new ErrorResponse(err.name, err.message));
  }

  console.error(err);
  return res.status(500).json({ error: "Something went wrong" });
}
