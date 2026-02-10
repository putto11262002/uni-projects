import config  from "../config";
import { IAuth, IJwtPayload } from "../types/auth";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import UnauthorizedException from "./exceptions/unauthorized-exception";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc"
dayjs.extend(utc)
export function generateAccessToken(auth: IAuth){
    const token = jwt.sign({subject: auth?._id, roles: auth?.role}, config.jwtSecret, {expiresIn: "5m"})
    return {token, exp: dayjs().add(5, 'minute')};
}


export function generateRefreshToken(auth: IAuth){
    const token = jwt.sign({subject: auth?._id, roles: auth.role}, config.jwtSecret, {expiresIn: "30d"})
    return {token, exp:  dayjs().add(30, 'day')};
}

/**
 * Comapre plaintext to the hashed if there are equilavent return true, otherwise false
 * @param password
 * @param hashed
 * @returns
 */
export async function comparePassword(password: string, hashed: string) {
        return  bcrypt.compare(password, hashed)
}


/**
 * Decode and verify refresh token, if the token is valid the payload is return,
 * otherwise an AuthException is thrown
 * @param token The refresh token to be verified
 */
export  function verifyRefreshToken(token: string) {

    try{
        const payload  = jwt.verify(token, config.jwtSecret);
        return payload as IJwtPayload
    }catch(e){

        if(e instanceof jwt.TokenExpiredError){
            throw new UnauthorizedException("JWT token has expired")
        }

        throw new UnauthorizedException("Invalid JWT token")
    }
}
/**
 * Decode and verify access token, if the token is valid the payload is return,
 * otherwise an AuthException is thrown
 * @param token The access token to be verified
 */
export function verifyAccessToken(token: string){

    try{

        const payload = jwt.verify(token, config.jwtSecret);
        return payload as IJwtPayload
    }catch(e){
        if(e instanceof jwt.TokenExpiredError){
            throw new UnauthorizedException("JWT token has expired")
        }

        throw new UnauthorizedException("Invalid JWT token")

    }
}
