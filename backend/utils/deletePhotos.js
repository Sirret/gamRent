// deletes a list of photos from cloudinary by publicId
const cloudinary = require('../config/cloudinary');

const deletePhotos = async (photos) => {
  for (const photo of photos) {
    await cloudinary.uploader.destroy(photo.publicId);
  }
};

module.exports = deletePhotos;
