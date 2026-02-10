import { NextFunction, Request, Response } from "express";
import UnauthorizedException from "../utils/exceptions/unauthorized-exception";

export function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (!req.auth) {
    return next(new UnauthorizedException());
  }
  // Inside auth-middleware.ts
// console.log("req.auth:", req.auth);

  return next();
}

export function isCustomer(req: Request, res: Response, next: NextFunction) {
  if (!req.auth) {
    return next(new UnauthorizedException());
  }
  console.log("req.auth:", req.auth);


  if (req.auth?.role !== "customer") {
    return next(new UnauthorizedException());
  }
  console.log("req.auth:", req.auth);

  return next();
}

export function isStaff(req: Request, res: Response, next: NextFunction) {
    if (!req.auth) {
      return next(new UnauthorizedException());
    }

    if (!(req.auth?.role === "staff" || req.auth?.role ==="admin")) {
      return next(new UnauthorizedException());
    }

    return next();
  }



  export function isAdmin(req: Request, res: Response, next: NextFunction) {
    if (!req.auth) {
      return next(new UnauthorizedException());
    }

    if (req.auth?.role !== "admin") {
      return next(new UnauthorizedException());
    }

    return next();
  }

  export function auth(resourceType: string[], role: string[]) {
    return (req: Request, res: Response, next: NextFunction) => {

      if (!req.auth) {
        return next(new UnauthorizedException());
      }
  
      if (!(role.includes(req.auth?.role) && resourceType.includes(req.auth?.resourceType))) {
        return next(new UnauthorizedException());
      }
      console.log("req.auth:", req.auth);

      return next();
    };
  }


