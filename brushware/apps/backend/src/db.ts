import mongoose from "mongoose";


export interface IMongoConfig {
    uri: string
    options?: mongoose.ConnectOptions
}

export async function initDbConnection(config: IMongoConfig){
    try{
        await mongoose.connect(config.uri, config.options)
        console.log("Connected to database")
    }catch(e){
        console.error("Cannot connect to database", e)
    }
}