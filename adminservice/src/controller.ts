import type { Request, Response } from "express";
import TryCatch from "./TryCatch.js";
import getBuffer from "./datauri.js";
import cloudinary from "cloudinary";
import { sql } from "./db.js";
import { redisclient } from "./index.js";

 interface AuthenticatedRequest extends Request {
    user?:{
        _id:string
        role:string
    }
}


export const addAlbum=TryCatch(async(req:AuthenticatedRequest,res:Response)=>{
    if(!req.user){
        res.status(401).json({
            message:"providen role is not given"
        })
        return;
    }
    // if(req.user?.role!=="admin"){
    //     res.status(403).json({
    //         message:"Forbidden"
    //     })
    //     return;
    // }
    const {title,description}=req.body;
    const file=req.file;
    if(!file){
        res.status(400).json({
            message:"file is required"
        })
        return;
    }
    
    const fileBuffer=getBuffer(file);

    if(!fileBuffer || !fileBuffer.content){
        res.status(400).json({
            message:"Invalid file"
        })
        return;
    }
    const cloud=await cloudinary.v2.uploader.upload(fileBuffer.content,{
        folder:"albums"
    });

    const result=await sql `INSERT INTO albums (title, description, thumbnail) VALUES (${title}, ${description}, ${cloud.secure_url}) RETURNING *`;
    if(redisclient.isReady){
        await redisclient.del("albums");
        console.log("albums cache cleared");
    }
    res.status(201).json({
        message:"Album created successfully",
        album:result[0]
    });

})
export const addSong=TryCatch(async(req:AuthenticatedRequest,res:Response)=>{
    if(!req.user){
        res.status(401).json({
            message:"providen role is not given"
        })
        return;
    }
    // if(req.user?.role!=="admin"){
    //     res.status(403).json({
    //         message:"Forbidden"
    //     })
    //     return;
    // }
    const {title,description,album}=req.body;
    const isAlbum=await sql `SELECT * FROM albums WHERE id=${album}`;
    if(isAlbum.length===0){
        res.status(400).json({
            message:"Invalid album id"
        })
        return;
    }
    const file=req.file;
    if(!file){
        res.status(400).json({
            message:"file is required"
        })
        return;
    }
    const fileBuffer=getBuffer(file);

    if(!fileBuffer || !fileBuffer.content){
        res.status(400).json({
            message:"Invalid file"
        })
        return;
    }
    const cloud=await cloudinary.v2.uploader.upload(fileBuffer.content,{
        folder:"songs",
        resource_type:"video"
    });
    const result=await sql `INSERT INTO songs (title, description, album_id, audio) VALUES (${title}, ${description}, ${album}, ${cloud.secure_url}) RETURNING *`;
    if(redisclient.isReady){
        await redisclient.del("songs");
        console.log("songs cache cleared");
    }
    res.status(201).json({
        message:"Song created successfully",
        song:result[0]
    });


})
export const addThumbnail=TryCatch(async(req:AuthenticatedRequest,res:Response)=>{
    if(!req.user){
        res.status(401).json({
            message:"providen role is not given"
        })
        return;
    }
    // if(req.user?.role!=="admin"){
    //     res.status(403).json({
    //         message:"Forbidden"
    //     })
    //     return;
    // }
    const song=await sql `SELECT * FROM songs WHERE id=${req.params.id}`;
    if(song.length===0){
        res.status(400).json({
            message:"Invalid song id"
        })
        return;
    }
    const file=req.file;
     if(!file){
        res.status(400).json({
            message:"file is required"
        })
        return;
    }
    const fileBuffer=getBuffer(file);

    if(!fileBuffer || !fileBuffer.content){
        res.status(400).json({
            message:"Invalid file"
        })
        return;
    }
    const cloud=await cloudinary.v2.uploader.upload(fileBuffer.content);

    const result=await sql `UPDATE songs SET thumbnail=${cloud.secure_url} WHERE id=${req.params.id} RETURNING *`;
     if(redisclient.isReady){
        await redisclient.del("songs");
        console.log("songs cache cleared");
    }
    res.status(200).json({
        message:"Thumbnail updated successfully",
        song:result[0]
    });
})
export const deleleAlbum=TryCatch(async(req:AuthenticatedRequest,res:Response)=>{
    if(!req.user){
        res.status(401).json({
            message:"providen role is not given"
        });
        return;
    }
    // if(req.user?.role!=="admin"){
    //     res.status(403).json({
    //         message:"Forbidden"
    //     });
    //     return;
    // }
    const {id}=req.params;
    const album=await sql `DELETE FROM albums WHERE ID=${id} RETURNING *`;
    await sql `DELETE FROM songs WHERE album_id=${id}`;
    if(redisclient.isReady){
        await redisclient.del("albums");
        console.log("albums cache cleared");
    }
   if(redisclient.isReady){
        await redisclient.del("songs");
        console.log("songs cache cleared");
    } res.status(200).json({
        message:"Album deleted successfully",
        album:album[0]
    });


    
})
export const deleteSong=TryCatch(async(req:AuthenticatedRequest,res:Response)=>{
    if(!req.user){
        res.status(401).json({
            message:"providen role is not given"
        });
        return;
    }
    // if(req.user?.role!=="admin"){
    //     res.status(403).json({
    //         message:"Forbidden"
    //     });
    //     return;
    // }
    const {id}=req.params;
    const song=await sql `DELETE FROM songs WHERE ID=${id} RETURNING *`;
        if(redisclient.isReady){
        await redisclient.del("songs");
        console.log("songs cache cleared");
     }
    res.status(200).json({
        message:"Song deleted successfully",
        song:song[0]
    });
});