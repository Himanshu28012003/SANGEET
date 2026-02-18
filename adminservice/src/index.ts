import express from "express";
import dotenv from "dotenv";
import { sql } from "./db.js";
import cloudinary from "cloudinary";
import adminrouter from "./route.js";
import redis from "redis";
const app=express();

dotenv.config();
if (!process.env.CLOUD_NAME || !process.env.CLOUD_API_KEY || !process.env.CLOUD_API_SECRET) {
   throw new Error("Cloudinary environment variables are not set");
}

cloudinary.v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
    secure: true
});

app.use(express.json());
app.use("/api/v1/admin",adminrouter);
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
async function initDB(){
    try {
        await sql
        `CREATE TABLE IF NOT EXISTS albums (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description VARCHAR(255) NOT NULL,
        thumbnail VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`;
         await sql
        `CREATE TABLE IF NOT EXISTS songs (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description VARCHAR(255) NOT NULL,
        thumbnail VARCHAR(255),
        audio VARCHAR(255) NOT NULL,
        album_id INTEGER REFERENCES albums(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`;
        
        // Allow null thumbnails for existing table
        await sql`ALTER TABLE songs ALTER COLUMN thumbnail DROP NOT NULL`;
        
        console.log("connection done");
        
        
    } catch (error) {
        console.error("Error initializing database:", error);
    }
}


initDB().then(()=>{
    app.listen(process.env.PORT, () => {
        console.log(`Admin service is running on port ${process.env.PORT}`);
    });
})

