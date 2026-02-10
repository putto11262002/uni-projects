import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt-util";
import { IJwtPayload, IAuth } from "../types/auth";
import { Auth } from "../domains/auth";

export async function jwtMiddleware(req: Request, res: Response, next: NextFunction) {
   
    let token: string | undefined


    if(req.cookies.token){
        token = req.cookies.token
    }

    if (
        req.headers.authorization &&
        req.headers.authorization.split(' ')[0] === 'Bearer'
      ) {
        token =  req.headers.authorization.split(' ')[1]; 
      }

    let payload: IJwtPayload
    if(token){
        try{
             payload = verifyAccessToken(token)
        }catch(e){
           return next()
        }
    }else{
        return next()
    }

    const auth = await Auth.findOne({_id: payload.subject}, {password: 0})

    if(!auth?.isLoggedOut){
        req.auth = auth as IAuth;
    }

    return next()
}