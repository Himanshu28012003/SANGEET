import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRouter from "./route.js";
dotenv.config();
const app = express();
app.use(express.json());

app.use("/api/v1/user", userRouter);
const connectDb=async()=>{
    try{
        mongoose.connect(process.env.MONGO_URI! as string,{
            dbName:"spotify"
        })
        console.log("database connected");
        

    }
    catch(error){
        console.log("Error connecting to database:");
    }
}
app.listen(3000,()=>{
    console.log("User Service is running on port 3000");
    connectDb();
});