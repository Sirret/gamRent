// handles admin requests and sends responses
const adminService = require('../services/adminService');

// GET /api/admin/listings
const getAllListings = async (req, res) => {
  try {
    const result = await adminService.listings(req.query);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

module.exports = { getAllListings };
