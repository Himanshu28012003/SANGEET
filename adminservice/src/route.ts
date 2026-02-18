import express from "express";
import uploadfile, { isAuth } from "./middleware.js";
import { addAlbum, addSong, addThumbnail, deleleAlbum, deleteSong } from "./controller.js";

const router=express.Router();
router.post("/album/new",isAuth,uploadfile,addAlbum);
router.post("/song/new",isAuth,uploadfile,addSong);
router.post("/song/:id",isAuth,uploadfile,addThumbnail);
router.delete("/album/:id",isAuth,deleleAlbum);
router.delete("/song/:id",isAuth,deleteSong);

export default router;