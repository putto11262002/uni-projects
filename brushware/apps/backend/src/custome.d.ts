import {IAuth} from "./domains/auth";

declare global {
    namespace Express {
      interface Request {
        auth: IAuth
      }
    }
  }