import express from "express";
import songRoutes from "./route.js";
import dotenv from "dotenv";
import redis from "redis";
dotenv.config();

const app =express();
app.use(express.json());
app.use("/api/v1", songRoutes);

export const redisclient=redis.createClient({
    ...(process.env.REDIS_PASSWORD && { password: process.env.REDIS_PASSWORD }),
    socket:{
        host:process.env.REDIS_HOST || "localhost",
        port: Number(process.env.REDIS_PORT) || 6379,
        connectTimeout: 10000
    }
})
console.log("redis client created");

redisclient.connect().then(()=>{
    console.log("connected to redis");
}).catch((error)=>{
    console.error("Error connecting to Redis:", error);
     process.exit(1); // Exit the application if Redis connection fails
})


const PORT=process.env.PORT 
app.listen(PORT,()=>{
    console.log(`song service is running on port ${PORT}`);
})