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

module.exports = { getListings, getMyListings, getListing };
