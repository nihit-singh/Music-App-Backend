const { ImageKit } = require('@imagekit/nodejs');

const imageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const uploadFile = async (file) => {
    const result = await imageKitClient.files.upload({
        file: file,
        fileName: "music_" + Date.now(),
        folder: "complete-backend/music"
    })
    return result;
}

module.exports = { uploadFile };