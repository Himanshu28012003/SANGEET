import type { AuthenticatedRequest } from "./middleware.js";
import { User } from "./model.js";
import TryCatch from "./TryCatch.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const UserRegister=TryCatch(async(req,res)=>{
    const {name,email,password}=req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
        return;
    }
    const user=await User.findOne({email});
    if(user){
        return res.status(400).json({
            message:"User already exists"
        })
        return;
    }
    const hashedPassword=await bcrypt.hash(password,10);
    const newUser=await User.create({
        name,
        email,
        password:hashedPassword
    })
    const token=jwt.sign({_id:newUser._id},process.env.JWT_SECRET! as string,{expiresIn:"7d"});
    res.status(201).json({
        user:newUser,
        token
    })

})
export const UserLogin=TryCatch(async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
        return;
    }
    const user=await User.findOne({email});
    if(!user){
        return res.status(400).json({
            message:"Invalid credentials"
        })
        return;
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid credentials"
        })
        return;
    }
    const token=jwt.sign({_id:user._id},process.env.JWT_SECRET! as string,{expiresIn:"7d"});
    res.status(200).json({

        message:"Login successful",
        user,
        token
    })

})
export const myProfile=TryCatch(async(req:AuthenticatedRequest,res)=>{
    const user=req.user;
    if(!user){
        return res.status(404).json({
            message:"User not found"
        })
        return;
    }
    res.json({
        user
    });
})