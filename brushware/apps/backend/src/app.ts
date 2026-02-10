import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { initDbConnection } from "./db";
import cookieParser from "cookie-parser";
import router from "./routes/index";
import fileUpload from "express-fileupload"
import { errorHandler } from "./handlers/error-handler";
import { jwtMiddleware } from "./middlewares/jwt-middleware";
import config from "./config";
import MailService from "./services/email-service";
import { ICreateStaff, createStaffService } from "./services/staff-service";
import InvalidArgumentException from "./utils/exceptions/invalid-argument-exception";

dotenv.config();

async function bootstrapApp(){
  if (process.env.NODE_ENV !== "test") {
    initDbConnection({ uri: config.mongoURI });
  }
  
  const app = express();
  


  // Allow requests only from http://localhost:3000
  app.use(
    cors({
      origin: ["http://localhost:3000","http://localhost:3002", ...config.allowedOrigins],
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"], // Add your allowed headers here
    })
  );
  app.use(express.json()); // JSON parser middleware
  app.use(cookieParser("secret", {})); // need to add secret
  app.use(express.urlencoded({extended: true}))
  app.use(fileUpload({createParentPath: true}))
  
  app.use(jwtMiddleware);
  
  // Use the main router at the root path
  app.use("/", router);

  // Create root staff user
 try{
  const rootUser: ICreateStaff = {
    firstName: "Root",
    lastName: "User",
    email: "root@example.com",
    password: "password",
    type: "admin"
  }
  await createStaffService(rootUser)
  console.log("root email: %s, root password: %s", rootUser.email, rootUser.password)
 }catch(e){
  if (e instanceof InvalidArgumentException){
    console.log("Root staff user alread exist")
  }else {
    console.error(e)
  }
 }
  
  await MailService.init({
    host: config.smtpHost,
    port: config.smtpPort,
    user: config.smtpUser,
    pass: config.smtpPass,
    secure: config.smtpSecure,
   })
  
  // Global error handler
  app.use(errorHandler);

  return app;
}


export default bootstrapApp;
