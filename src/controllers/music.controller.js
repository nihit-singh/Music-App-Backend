require('dotenv').config();
const musicModel = require('../model/music.model');
const musicUpload = require('../services/storage.service');
const albumModel = require('../model/album.model');
const jwt = require('jsonwebtoken');

const createMusic = async (req, res) => {
    try {
        const { title } = req.body;
        const file = req.file;

        const result = await musicUpload.uploadFile(file.buffer.toString('base64'));

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        })

        return res.status(201).json({ message: "Music uploaded successfully", music });
    }
    catch (err) {
        // console.log(err);
        if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Unauthorized" });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}

const createAlbum = async (req,res) => {
    try {
        const { title, musicIds } = req.body;
        
        const album = await albumModel.create({
            title: title,
            artist: req.user.id,
            musics: musicIds,
        })

        return res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            }
        });
    }
    catch (err) {
        // console.log(err);
        if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Unauthorized" });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}

const getAllMusic = async (req,res) => {
    const music = await musicModel.find().populate("artist", "username email");

    res.status(200).json({
        message: "Music fetch successfully",
        musics: music,
    });
}

const getAllAlbum = async (req,res) => {
    const music = await albumModel.find().populate("artist");

    res.status(200).json({
        message: "Music fetch successfully",
        musics: music,
    });
}

const getAlbumById = async (req,res) => {
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("musics");

    return res.status(200).json({
        message: "Album fetch successfully",
        album: album,
    })
}

module.exports = { createMusic, createAlbum, getAllMusic, getAllAlbum, getAlbumById };