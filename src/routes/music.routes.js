const express = require('express');
const musicController = require('../controllers/music.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
});

const router= express.Router();

router.post('/upload', authMiddleware.authArtist ,upload.single("music"), musicController.createMusic);
router.post('/createAlbum', authMiddleware.authArtist, musicController.createAlbum);
router.post('/', authMiddleware.authUser, musicController.getAllMusic);
router.post('/albums', authMiddleware.authArtist, musicController.getAllAlbum);
router.post('/albums/:albumId', authMiddleware.authUser, musicController.getAlbumById);



module.exports = router;