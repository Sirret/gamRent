// listing api routes
const express = require('express');
const router = express.Router();
const { getListings, getMyListings, getListing } = require('../controllers/listingController');
const protect = require('../middleware/protect');
const requireRole = require('../middleware/requireRole');

router.get('/', getListings);
// /mine has to come before /:id or express reads "mine" as an id
router.get('/mine', protect, requireRole('landlord'), getMyListings);
router.get('/:id', getListing);

module.exports = router;
