// deletes a list of photos from cloudinary by publicId
const cloudinary = require('../config/cloudinary');

const deletePhotos = async (photos) => {
  for (const photo of photos) {
    // the sample photos are shared by the seed listings so never delete them
    if (photo.publicId.startsWith('gamrent/samples/')) continue;
    await cloudinary.uploader.destroy(photo.publicId);
  }
};

module.exports = deletePhotos;
