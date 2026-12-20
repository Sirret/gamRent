const mongoose = require('mongoose');
const areas = require('../utils/areas');

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title must be at most 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: [20, 'Description must be at least 20 characters'],
      maxlength: [2000, 'Description must be at most 2000 characters'],
    },
    area: {
      type: String,
      required: [true, 'Area is required'],
      enum: { values: areas, message: 'Area is not on the list' },
    },
    address: {
      type: String,
      maxlength: [200, 'Address must be at most 200 characters'],
    },
    pricePerMonth: {
      type: Number,
      required: [true, 'Price is required'],
      min: [500, 'Price must be at least D500'],
      max: [500000, 'Price must be at most D500,000'],
    },
    bedrooms: {
      type: Number,
      required: [true, 'Bedrooms is required'],
      min: [0, 'Bedrooms must be 0 to 10'],
      max: [10, 'Bedrooms must be 0 to 10'],
      validate: { validator: Number.isInteger, message: 'Bedrooms must be a whole number' },
    },
    bathrooms: {
      type: Number,
      required: [true, 'Bathrooms is required'],
      min: [0, 'Bathrooms must be 0 to 10'],
      max: [10, 'Bathrooms must be 0 to 10'],
      validate: { validator: Number.isInteger, message: 'Bathrooms must be a whole number' },
    },
    furnished: {
      type: Boolean,
      default: false,
    },
    photos: {
      type: [{ url: String, publicId: String }],
      validate: { validator: (photos) => photos.length <= 6, message: 'Up to 6 photos only' },
    },
    location: {
      lat: {
        type: Number,
        required: [true, 'Location is required'],
        min: [13.0, 'Location must be in The Gambia'],
        max: [13.9, 'Location must be in The Gambia'],
      },
      lng: {
        type: Number,
        required: [true, 'Location is required'],
        min: [-16.9, 'Location must be in The Gambia'],
        max: [-13.7, 'Location must be in The Gambia'],
      },
    },
    status: {
      type: String,
      enum: ['available', 'taken'],
      default: 'available',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner is required'],
    },
  },
  { timestamps: true }
);

listingSchema.index({ status: 1, area: 1, pricePerMonth: 1 });
listingSchema.index({ owner: 1 });
listingSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Listing', listingSchema);
