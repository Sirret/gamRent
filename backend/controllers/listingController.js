// handles listing requests and sends responses
const listingService = require('../services/listingService');

// GET /api/listings
const getListings = async (req, res) => {
  try {
    const result = await listingService.list(req.query);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

// GET /api/listings/mine
const getMyListings = async (req, res) => {
  try {
    const result = await listingService.mine(req.user._id);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

// GET /api/listings/:id
const getListing = async (req, res) => {
  try {
    const listing = await listingService.get(req.params.id);
    res.status(200).json(listing);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

// POST /api/listings
const createListing = async (req, res) => {
  try {
    const listing = await listingService.create(req.body, req.photos, req.user._id);
    res.status(201).json(listing);
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

// PATCH /api/listings/:id
const updateListing = async (req, res) => {
  try {
    const listing = await listingService.update(req.params.id, req.body, req.photos, req.user);
    res.status(200).json(listing);
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

// DELETE /api/listings/:id
const deleteListing = async (req, res) => {
  try {
    await listingService.remove(req.params.id, req.user);
    res.status(200).json({ message: 'Listing deleted' });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

module.exports = { getListings, getMyListings, getListing, createListing, updateListing, deleteListing };
