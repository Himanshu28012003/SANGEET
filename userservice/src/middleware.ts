import type { NextFunction, Request, Response } from "express";
import type {  JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";
import { User, type IUser } from "./model.js";
export interface AuthenticatedRequest extends Request {
    user?: IUser | null;
}

export const isAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = req.headers.token as string;
    if (!token) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }
    const decoded=jwt.verify(token,process.env.JWT_SECRET! as string) as JwtPayload;
    if(!decoded._id){
        res.status(401).json({
            message:"Unauthorized"
        })
        return;
    }
    const userId=decoded._id;
    const user=await User.findById(userId).select("-password");
    if(!user){
        res.status(401).json({
            message:"Unauthorized"
        })
        return;
    }
    req.user=user;
    next();
  } catch (error: any) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};
