// takes up to 6 photos from the form and sends them to cloudinary
const multer = require('multer');
const cloudinary = require('../config/cloudinary');

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

const multerUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 6 },
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      const error = new Error('Photos must be jpg, png or webp');
      error.statusCode = 400;
      cb(error);
    }
  },
});

// sends one photo to cloudinary and gives back its url and publicId
const sendToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: 'gamrent' }, (error, result) => {
      if (error) return reject(error);
      resolve({ url: result.secure_url, publicId: result.public_id });
    });
    stream.end(file.buffer);
  });
};

const upload = [
  multerUpload.array('photos', 6),
  async (req, res, next) => {
    try {
      const files = req.files || [];
      req.photos = await Promise.all(files.map(sendToCloudinary));
      next();
    } catch (error) {
      next(error);
    }
  },
];

module.exports = upload;
