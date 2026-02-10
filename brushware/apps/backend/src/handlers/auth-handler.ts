// import { NextFunction, Request, Response } from "express";
// import { Auth } from "../domains/auth";
// import UnauthorizedException from "../utils/exceptions/unauthorized-exception";
// import { verifyRefreshToken, generateAccessToken, comparePassword, generateRefreshToken } from "../utils/jwt-util";
// import { IConfig } from "../config";
// import { z } from "zod";
// import { IAuth } from "../types/auth";
// import ValidationException from "../utils/exceptions/validation-exception";

// export type AuthResponse = Omit<IAuth, "credentials" | "_id" | "resourceId" > & { _id: string, resourceId: string };
 

// export function tokenHandler(config: IConfig) {
    
//     return async function(req: Request, res: Response, next: NextFunction) {
//     try {
//       const refreshToken = req.cookies.token;
   
//       if (!refreshToken) {
//         return next(new UnauthorizedException());
//       }
   
//       const { subject } = verifyRefreshToken(refreshToken, config.jwtSecret);
   
//       const auth = await Auth.findOne({
//         _id: subject,
//       });
   
//       if (!auth) {
//         return next(new UnauthorizedException());
//       }
   
//       const { token: accessToken, exp } = generateAccessToken(auth, config.jwtSecret);
   
//       return res.json({ accessToken: accessToken, exp: exp.toISOString() });
//     } catch (err) {
//       return next(err);
//     }
//   }}


//   export type ILoginResponse = {
//     auth: AuthResponse;
//     accessToken: string;
//     exp: string;
//   };
   
   
   
//   const LoginRequestSchema = z.object({
//     usernameOrEmail: z.string(),
//     password: z.string()
//   })

// export function loginHandler(config: IConfig) {
//     return async function(req: Request, res: Response, next: NextFunction) {
//         try {
//           // Validate body to ensure that it contains key and secret require for logging in 
//           const bodyValidationRes = LoginRequestSchema.safeParse(req.body);
//           if(!bodyValidationRes.success){
//             return next(new ValidationException(bodyValidationRes.error.format()))
//           }
//           const {usernameOrEmail, password} = bodyValidationRes.data;
       
       
//           const auth = await Auth.findOne({
//             "credentials.key": usernameOrEmail, 
//           });
      
      
//           if (!auth) {
//             return next(new UnauthorizedException("User does not exist"));
//           }
       
//           const credential = auth.credentials.find(
//             ({ key }) => key === usernameOrEmail
//           );
       
//           if (!credential) {
//             return next(new UnauthorizedException("User does not exist"));
//           }
       
//           const matched = await comparePassword(password, credential?.secret);
       
//           if (!matched) {
//             next(new UnauthorizedException("Incorrect password"));
//           }
       
//           const { token: accessToken, exp } = generateAccessToken(auth, config.jwtSecret);
       
//           const { token: refreshToken } = generateRefreshToken(auth, config.jwtSecret);
       
//           await Auth.updateOne({ _id: auth._id }, { $set: { isLoggedOut: false } });
       
//           res.cookie("token", refreshToken, { httpOnly: true });
       
//           const response: ILoginResponse = {
//             auth: {
//               role: auth.role,
//               createdAt: auth.createdAt,
//               updatedAt: auth.updatedAt,
//               _id: auth._id.toHexString(),
//               resourceId: auth.resourceId.toHexString(),
//               resourceType: auth.resourceType,
//             },
//             accessToken,
//             exp: exp.toISOString(),
//           };
       
//           return res.json(response);
//         } catch (err) {
//           return next(err);
//         }
//       }
// }


// export function logoutHandler(config: IConfig) {
//     return async function(req: Request, res: Response, next: NextFunction) {
//         try {
//           // Black list the user
//           await Auth.updateOne(
//             { _id: req.auth._id },
//             { $set: { isLoggedOut: true } }
//           );
       
//           res.clearCookie("token") // clear cookie
       
//           return res.json({ message: "Logout successful" });
//         } catch (err) {
//           return next(err);
//         }
//       }
// }


// export type IMeResponse = {
//     auth: AuthResponse;
//   };

// export function getMeHandler(config: IConfig) {
//     return async function(req: Request, res: Response, next: NextFunction) {
//         try {
//           const response: IMeResponse = {
//             auth: {
//               resourceId: req.auth.resourceId.toHexString(),
//               resourceType: req.auth.resourceType,
//               role: req.auth.role,
//               _id: req.auth._id.toHexString(),
//               createdAt: req.auth.createdAt,
//               updatedAt: req.auth.updatedAt,
//             },
//           };
       
//           return res.json(response);
//         } catch (err) {
//           return next(err);
//         }
//       }
// }