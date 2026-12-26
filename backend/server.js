const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const cloudinary = require('./config/cloudinary');
const authRoutes = require('./routes/authRoutes');
const listingRoutes = require('./routes/listingRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const adminRoutes = require('./routes/adminRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/AppError');

// warn about settings missing from .env
const required = ['MONGO_URI', 'JWT_SECRET', 'CLIENT_URL', 'CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'];
const missing = required.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.log('Missing settings in .env:', missing.join(', '));
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
// express 5 leaves req.body undefined when nothing is sent, so start with an empty object
app.use((req, res, next) => {
  req.body = req.body || {};
  next();
});
app.use(logger);
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/admin', adminRoutes);

// these two must stay after all the routes
app.use((req, res, next) => next(new AppError(404, 'Route not found')));
app.use(errorHandler);

// check cloudinary on start, the server still runs if it fails
cloudinary.api
  .ping()
  .then(() => console.log('Cloudinary connected'))
  .catch((error) => console.log('Cannot connect to Cloudinary:', error.message || error.error.message));

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => console.log('Cannot connect to MongoDB:', error.message));
