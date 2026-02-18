import axios from "axios";
import dotenv from "dotenv";
import type { NextFunction, Request, Response } from "express";
import multer from "multer";
// import multer from "multer";
dotenv.config();

export interface IUser {
    name:string;
    email:string;
    password:string;
    role:string;
    playlist:string[];
}

export interface AuthenticatedRequest extends Request {
    user?:IUser | null;
}

export const isAuth=async(req:AuthenticatedRequest,res:Response,next:NextFunction):Promise<void>=>{
    try {
        const token=req.headers.token as string;
        if(!token){
            res.status(401).json({
                message:"Unauthorized"
            })
            return;
        }
        const {data}=await axios.get(process.env.USER_URL!+"/api/v1/user/user/me",{
            headers:{
                token
            }
        })
        req.user=data;
        next();
        
    } catch (error) {
        res.json({
            message:"Authentication failed"
        })
    }
}
//multer config



const storage=multer.memoryStorage();

const uploadfile=multer({storage}).single('file');

export default uploadfile;