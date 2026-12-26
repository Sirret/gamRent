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

// turns multer errors into a readable message
const uploadMessage = (error) => {
  if (error.code === 'LIMIT_FILE_SIZE') return 'Each photo must be 5 MB or less';
  if (error.code === 'LIMIT_FILE_COUNT') return 'Up to 6 photos only';
  // multer also uses this code when there are more than 6 photos in the photos field
  if (error.code === 'LIMIT_UNEXPECTED_FILE') return error.field === 'photos' ? 'Up to 6 photos only' : 'Photos must be sent as "photos"';
  return error.message;
};

const upload = [
  // read the photos from the form, bad files get a 400 with a message
  (req, res, next) => {
    multerUpload.array('photos', 6)(req, res, (error) => {
      if (error) {
        return res.status(400).json({ message: uploadMessage(error) });
      }
      next();
    });
  },
  // send each photo to cloudinary
  async (req, res, next) => {
    try {
      const files = req.files || [];
      req.photos = await Promise.all(files.map(sendToCloudinary));
      next();
    } catch (error) {
      res.status(500).json({ message: 'Photo upload failed, please try again' });
    }
  },
];

module.exports = upload;
