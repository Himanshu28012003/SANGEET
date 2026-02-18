import express from "express";
import { myProfile, UserLogin, UserRegister } from "./controller.js";
import { isAuth } from "./middleware.js";

const router=express.Router();

router.post("/signup",UserRegister);
router.post("/login",UserLogin);
router.get("/user/me",isAuth,myProfile);

export default router;