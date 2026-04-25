const musicModel = require('../models/music.model')
const {uploadFile} = require('../services/storage.service')
const albumModel = require('../models/album.model')
const jwt = require('jsonwebtoken')



const createMusic = async(req,res)=>{

    // const token = req.cookies.token

    // if(!token)
    // {
    //     return res.status(401).json({
    //         message:" unauthorized (token is unavailable)"
    //     })
    // }

    // try {
    //     const decoded = jwt.verify(token,process.env.JWT_SECRET)
    //     if(decoded.role !== "artist")
    //     {
    //         return res.status(403).json({
    //             message:" forbidden (not a artist)"
    //         })
    //     }

    
    

    const { title} = req.body
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist:req.user.id
    })

    res.status(201).json({
        message:"music created successfully",
        music:{
            id:music._id,
            uri:music.uri,
            title:music.title,
            artist:music.artist
        }
    })
    // } catch (error) {
    //     console.log(error)
    //     console.log('invalid token',error)
    // }

}

const createAlbum = async(req,res)=>{
    // const token = req.cookies.token

    // if(!token)
    // {
    //     return res.status(401).json({
    //         message:"token is not available "
    //     })
    // }

    // try {
        
    //     const decoded = jwt.verify(token, process.env.JWT_SECRET)

    //     if(decoded.role != "artist")
    //     {
    //         return res.status(403).json({
    //             message:"You don't have access to create a album"
    //         })
    //     }


        const {title, musics} = req.body
        const album = await albumModel.create({
            title,
            artist:req.user.id,
            musics:musics

        })
        res.status(201).json({
            message:"ablum is created successfully",
            album:{
                id:album._id,
                title:album.title,
                artist:album.artist,
                music:album.musics
            }
        })


    // } catch (error) {
    //     console.log(error)
    //     return res.status(401).json({
    //         message:"unauthorized (error in token)"
    //     })
    // }
}

const getAllMusics = async(req,res)=>{
    const musics = await musicModel.find().limit(10).skip(0).populate("artist","username email")

    res.status(200).json({
        message:"music fetched successfully",
        musics
    })
}

const getAllAlbums = async(req,res)=>{
    const albums = await albumModel.find().select("title artist").populate("artist","username")

    res.status(200).json({
        message:"fetched all albums successfully",
        albums:albums
    })

}

const getAlbumById = async(req,res)=>{
    const albumId = req.params.albumId

    const album = await albumModel.findById(albumId).populate("artist","username email").populate("musics")

    return res.status(200).json({
        message:"album fetched successfully",
        album:album
    })
}

module.exports = {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums,
    getAlbumById
}