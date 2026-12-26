// admin database logic used by the admin controller
const Listing = require('../models/Listing');

// GET /api/admin/listings, every listing in any status with its landlord
const listings = async (query) => {
  const page = Math.max(parseInt(query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit) || 9, 1), 50);

  const items = await Listing.find({})
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .populate('owner', 'name email');
  const total = await Listing.countDocuments({});

  return { items, page, pages: Math.max(Math.ceil(total / limit), 1), total };
};

module.exports = { listings };
