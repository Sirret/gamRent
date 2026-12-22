// listing database logic used by the listing controller
const mongoose = require('mongoose');
const Listing = require('../models/Listing');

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
  if (bedrooms) filter.bedrooms = { $gte: Number(bedrooms) };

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

module.exports = { list, mine, get, findListing, makeError };
