import { Application } from "express";

import {MongoMemoryServer} from "mongodb-memory-server"
import mongoose from "mongoose";
let mongodb: MongoMemoryServer;
import {initDbConnection} from "../src/db"
export let app: Application
import boostrapApp from "../src/app"
beforeAll(async () => {

    mongodb = await MongoMemoryServer.create()
    initDbConnection({uri: mongodb.getUri()})
    app = await boostrapApp()
    
})

afterAll(async () => {
    mongoose.disconnect()
    await mongodb.stop()
    
} )


