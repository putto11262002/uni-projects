import express from "express";
import { IAuth } from "../types/auth";
import { Auth } from "../domains/auth";
import UnauthorizedException from "../utils/exceptions/unauthorized-exception";
import {
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt-util";
import { isAuthenticated } from "../middlewares/auth-middleware";
import { z } from "zod";
import ValidationException from "../utils/exceptions/validation-exception";
 
const router = express.Router();
 
export type AuthResponse = Omit<IAuth, "credentials" | "_id" | "resourceId" > & { _id: string, resourceId: string };
 
export type ILoginResponse = {
  auth: AuthResponse;
  accessToken: string;
  exp: string;
};
 
 
 
const loginBodyValidator = z.object({
  usernameOrEmail: z.string(),
  password: z.string()
})
 
/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login with email or username
 *     tags: [Auth]
 *
 */
router.post("/login", async (req, res, next) => {
  try {
    // Validate body to ensure that it contains key and secret require for logging in 
    const bodyValidationRes = loginBodyValidator.safeParse(req.body);
    if(!bodyValidationRes.success){
      return next(new ValidationException(bodyValidationRes.error.format()))
    }
    const {usernameOrEmail, password} = bodyValidationRes.data;
 
 
    const auth = await Auth.findOne({
      "credentials.key": usernameOrEmail, 
    });


    if (!auth) {
      return next(new UnauthorizedException("User does not exist"));
    }
 
    const credential = auth.credentials.find(
      ({ key }) => key === usernameOrEmail
    );
 
    if (!credential) {
      return next(new UnauthorizedException("User does not exist"));
    }
 
    const matched = await comparePassword(password, credential?.secret);
 
    if (!matched) {
      next(new UnauthorizedException("Incorrect password"));
    }
 
    const { token: accessToken, exp } = generateAccessToken(auth);
 
    const { token: refreshToken } = generateRefreshToken(auth);
 
    await Auth.updateOne({ _id: auth._id }, { $set: { isLoggedOut: false } });
 
    res.cookie("token", refreshToken, { httpOnly: true });
 
    const response: ILoginResponse = {
      auth: {
        role: auth.role,
        createdAt: auth.createdAt,
        updatedAt: auth.updatedAt,
        _id: auth._id.toHexString(),
        resourceId: auth.resourceId.toHexString(),
        resourceType: auth.resourceType
      },
      accessToken,
      exp: exp.toISOString()
    };
 
    return res.json(response);
  } catch (err) {
    return next(err);
  }
});
 
/**
 * @openapi
 * /auth/token:
 *      post:
 *          summary: Retreive a new access token
 *          description: Retreive a new access token using the refresh token stored in http cookie.
 *           If refresh token is not present or is invalid a UnathenticatedException is thrown.
 *          tags: [Auth]
 */
router.post("/token", async (req, res, next) => {
  try {
    const refreshToken = req.cookies.token;
 
    if (!refreshToken) {
      return next(new UnauthorizedException());
    }
 
    const { subject } = verifyRefreshToken(refreshToken);
 
    const auth = await Auth.findOne({
      _id: subject,
    });
 
    if (!auth) {
      return next(new UnauthorizedException());
    }
 
    const { token: accessToken, exp } = generateAccessToken(auth);
 
    return res.json({ accessToken: accessToken, exp: exp.toISOString() });
  } catch (err) {
    return next(err);
  }
});
 
/**
 * @openapi
 *
 *  /auth/logout:
 *      post:
 *          summary: Logout
 *          description: Logout before the tokens expires.
 *           The client must be authenticated otherwise an UnauthenticaatedException is thrown.
 *          tags: [Auth]
 *          security:
 *              - bearerAuth: []
 */
 
router.post("/logout", isAuthenticated, async (req, res, next) => {
  try {
    // Black list the user
    await Auth.updateOne(
      { _id: req.auth._id },
      { $set: { isLoggedOut: true } }
    );
 
    res.clearCookie("token") // clear cookie
 
    return res.json({ message: "Logout successful" });
  } catch (err) {
    return next(err);
  }
});
 
export type IMeResponse = {
  auth: AuthResponse;
};
 
router.get("/me", isAuthenticated, async (req, res, next) => {
  try {
    const response: IMeResponse = {
      auth: {
        resourceId: req.auth.resourceId.toHexString(),
        resourceType: req.auth.resourceType,
        role: req.auth.role,
        _id: req.auth._id.toHexString(),
        createdAt: req.auth.createdAt,
        updatedAt: req.auth.updatedAt,
      },
    };
 
    return res.json(response);
  } catch (err) {
    return next(err);
  }
});
 
export default router;