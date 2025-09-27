import { app } from "./app.js";
import connectDB from "./db/index.js";
import dotenv from "dotenv";


dotenv.config({
    path:'./.env'
});
connectDB().then(e=>{
    app.listen(process.env.PORT||5000,()=>{
        console.log(`Listening on port ${process.env.PORT||5000}`);
    })
}).catch((err)=>{
    console.log("Mongo error",err);
})