// listing api routes
const express = require('express');
const router = express.Router();
const {
  getListings,
  getMyListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
} = require('../controllers/listingController');
const protect = require('../middleware/protect');
const requireRole = require('../middleware/requireRole');
const upload = require('../middleware/upload');

router.get('/', getListings);
// /mine has to come before /:id or express reads "mine" as an id
router.get('/mine', protect, requireRole('landlord'), getMyListings);
router.get('/:id', getListing);

router.post('/', protect, requireRole('landlord'), upload, createListing);
router.patch('/:id', protect, requireRole('landlord'), upload, updateListing);
router.delete('/:id', protect, deleteListing);

module.exports = router;
