// listing database logic used by the listing controller
const mongoose = require('mongoose');
const Listing = require('../models/Listing');
const Inquiry = require('../models/Inquiry');
const deletePhotos = require('../utils/deletePhotos');

// makes an error with a status code for the controller to send
const makeError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// finds one listing or throws 400 for a bad id and 404 if it is not there
const findListing = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw makeError(400, 'Invalid listing id');
  }
  const listing = await Listing.findById(id);
  if (!listing) {
    throw makeError(404, 'Listing not found');
  }
  return listing;
};

// GET /api/listings with search filters and pages
const list = async (query) => {
  const { q, area, minPrice, maxPrice, bedrooms } = query;

  const page = Math.max(parseInt(query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit) || 9, 1), 50);

  // only available places show up in the public list
  const filter = { status: 'available' };
  if (q) filter.$text = { $search: q };
  if (area) filter.area = area;
  if (minPrice || maxPrice) {
    filter.pricePerMonth = {};
    if (minPrice) filter.pricePerMonth.$gte = Number(minPrice);
    if (maxPrice) filter.pricePerMonth.$lte = Number(maxPrice);
  }
  // 0 means a studio so it is an exact match, any other number means that many or more
  if (bedrooms === '0') filter.bedrooms = 0;
  else if (bedrooms) filter.bedrooms = { $gte: Number(bedrooms) };

  const items = await Listing.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
  const total = await Listing.countDocuments(filter);

  // at least 1 page so an empty list shows "Page 1 of 1"
  return { items, page, pages: Math.max(Math.ceil(total / limit), 1), total };
};

// GET /api/listings/mine for the logged in landlord
const mine = async (userId) => {
  const items = await Listing.find({ owner: userId }).sort({ createdAt: -1 });
  return { items };
};

// GET /api/listings/:id with the owner name and phone
const get = async (id) => {
  const listing = await findListing(id);
  await listing.populate('owner', 'name phone');
  return listing;
};

// the fields a landlord is allowed to send
const fields = ['title', 'description', 'area', 'address', 'pricePerMonth', 'bedrooms', 'bathrooms', 'furnished', 'status'];

// POST /api/listings, photos are already on cloudinary from the upload middleware
const create = async (body, photos, userId) => {
  const data = { photos, owner: userId, location: body.location };
  fields.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });

  try {
    return await Listing.create(data);
  } catch (error) {
    // the listing was not saved so remove the photos we just uploaded
    await deletePhotos(photos);
    throw error;
  }
};

// PATCH /api/listings/:id, only the owner can edit
const update = async (id, body, photos, user) => {
  let listing;
  try {
    listing = await findListing(id);
    if (listing.owner.toString() !== user._id.toString()) {
      throw makeError(403, 'You can only edit your own listing');
    }
  } catch (error) {
    await deletePhotos(photos);
    throw error;
  }

  fields.forEach((field) => {
    if (body[field] !== undefined) listing[field] = body[field];
  });
  if (body.location) {
    if (body.location.lat !== undefined) listing.location.lat = body.location.lat;
    if (body.location.lng !== undefined) listing.location.lng = body.location.lng;
  }

  // removePhotos is a list of publicIds the landlord wants gone
  const removeIds = [].concat(body.removePhotos || []);
  const removed = listing.photos.filter((photo) => removeIds.includes(photo.publicId));
  const kept = listing.photos.filter((photo) => !removeIds.includes(photo.publicId));

  if (kept.length + photos.length > 6) {
    await deletePhotos(photos);
    throw makeError(400, 'Up to 6 photos only');
  }
  listing.photos = [...kept, ...photos];

  try {
    await listing.save();
  } catch (error) {
    await deletePhotos(photos);
    throw error;
  }

  // only delete the old photos once the listing saved
  await deletePhotos(removed);
  return listing;
};

// DELETE /api/listings/:id, the owner or an admin
const remove = async (id, user) => {
  const listing = await findListing(id);
  if (listing.owner.toString() !== user._id.toString() && user.role !== 'admin') {
    throw makeError(403, 'You can only delete your own listing');
  }

  await deletePhotos(listing.photos);
  await Inquiry.deleteMany({ listing: listing._id });
  await listing.deleteOne();
};

module.exports = { list, mine, get, create, update, remove };
