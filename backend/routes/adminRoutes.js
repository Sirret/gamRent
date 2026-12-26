// admin api routes, admin only
// deleting a listing uses the normal DELETE /api/listings/:id
const express = require('express');
const router = express.Router();
const { getAllListings } = require('../controllers/adminController');
const protect = require('../middleware/protect');
const requireRole = require('../middleware/requireRole');

router.get('/listings', protect, requireRole('admin'), getAllListings);

module.exports = router;
