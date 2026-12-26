// inquiry api routes, every one needs a logged in user
const express = require('express');
const router = express.Router();
const {
  createInquiry,
  getReceived,
  getSent,
  getInquiry,
  updateInquiry,
  deleteInquiry,
} = require('../controllers/inquiryController');
const protect = require('../middleware/protect');
const requireRole = require('../middleware/requireRole');

router.post('/', protect, requireRole('renter'), createInquiry);
// /received and /sent have to come before /:id
router.get('/received', protect, requireRole('landlord'), getReceived);
router.get('/sent', protect, requireRole('renter'), getSent);
router.get('/:id', protect, getInquiry);
router.patch('/:id', protect, updateInquiry);
router.delete('/:id', protect, deleteInquiry);

module.exports = router;
