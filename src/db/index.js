import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB=async()=>{
    try{
        const db=await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        console.log(`MongoDB connected: ${db.connection.host}`);
    }catch(err){
        console.log("mongo error",err);
        process.exit(1);
    }
 
}
export default connectDB;