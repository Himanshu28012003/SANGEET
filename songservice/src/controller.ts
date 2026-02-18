import type { Request, Response } from "express";
import { sql } from "./db.js";
import TryCatch from "./TryCatch.js";
import redis from "redis";
import { redisclient } from "./index.js";


export const getAllAlbums=TryCatch(async(req:Request,res:Response)=>{
     let albums;
     const CACHE_EXPIRY=1800;

     if(redisclient.isReady){
         albums=await redisclient.get("albums");
     }
     if(albums){
         console.log("cache hit");
         res.json(JSON.parse(albums));
         return;
     }
     else{
         console.log("cache miss");
         albums=await sql `SELECT * FROM albums`;
         if(redisclient.isReady){
             await redisclient.set("albums",JSON.stringify(albums),{EX: CACHE_EXPIRY})

         }
            res.json(albums);
            return;
     }
       
    }
)


export const getAllSongs=TryCatch(async(req:Request,res:Response)=>{
    let songs
    const CACHE_EXPIRY=1800;

    if(redisclient.isReady){
        const songs=await redisclient.get("songs");
    }
    if(songs){
        console.log("cache hit");
        res.json(JSON.parse(songs));
        return;
    }
    else{
        console.log("cache miss");
        songs=await sql `SELECT * FROM songs`;
        if(redisclient.isReady){
            await redisclient.set("songs",JSON.stringify(songs),{EX: CACHE_EXPIRY})
        }
        res.json(songs);
        return;
    }
})
export const getAllSongsOfAlbum=TryCatch(async(req:Request,res:Response)=>{
    const {id}=req.params;
    let album,songs;
    const CACHE_EXPIRY=1800;

    if(redisclient.isReady){
        album=await redisclient.get(`album:${id}`);
        if(album){
            console.log("cache hit");
            res.json(JSON.parse(album));
            return;
        }
    }


    const albumResult=await sql `SELECT * FROM albums WHERE id=${id}`;
    if(albumResult.length===0){
        res.status(400).json({
            message:"Invalid album id"
        })
        return;
    }
    const songsResult=await sql `SELECT * FROM songs WHERE album_id=${id}`;

    const response={songs:songsResult,album:albumResult[0]};
    if(redisclient.isReady){
        await redisclient.set(`album:${id}`,JSON.stringify(response),{EX: CACHE_EXPIRY})
    }
    res.json(response);
})

export const getSingleSong=TryCatch(async(req:Request,res:Response)=>{
    const CACHE_EXPIRY=1800;
    if(redisclient.isReady){
        const song=await redisclient.get(`song:${req.params.id}`);
        if(song){
        console.log("cache hit");
        res.json(JSON.parse(song));
        return;
    }
    }
    
    const song=await sql `SELECT * FROM songs WHERE id=${req.params.id}`;

    if(song.length===0){
        res.status(400).json({
            message:"Invalid song id"
        })
        return;
    }
    if(redisclient.isReady){
        await redisclient.set(`song:${req.params.id}`,JSON.stringify(song[0]),{EX: CACHE_EXPIRY})

    }
    res.json(song[0]);
})

