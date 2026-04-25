const express = require('express')
const {  createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById } = require('../controllers/music.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const multer = require('multer')


const upload = multer({
    storage: multer.memoryStorage()
})


const router = express.Router()


router.post('/upload',authMiddleware.authArtist,upload.single("music"),createMusic)

router.post('/album',authMiddleware.authArtist,createAlbum)

router.get('/',authMiddleware.authUser,getAllMusics)

router.get('/album',authMiddleware.authUser,getAllAlbums)

router.get('/album/:albumId',authMiddleware.authUser,getAlbumById)

module.exports = router