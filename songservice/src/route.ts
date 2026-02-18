import express from "express";

const router=express.Router();

import { getAllAlbums, getAllSongs, getAllSongsOfAlbum, getSingleSong } from "./controller.js";

router.get("/album/all",getAllAlbums)
router.get("/song/all",getAllSongs);
router.get("/album/:id",getAllSongsOfAlbum);
router.get("/song/:id",getSingleSong);

export default router;