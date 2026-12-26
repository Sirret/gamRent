// inquiry database logic used by the inquiry controller
const mongoose = require('mongoose');
const Inquiry = require('../models/Inquiry');
const Listing = require('../models/Listing');

// makes an error with a status code for the controller to send
const makeError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// finds one inquiry or throws 400 for a bad id and 404 if it is not there
const findInquiry = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw makeError(400, 'Invalid inquiry id');
  }
  const inquiry = await Inquiry.findById(id);
  if (!inquiry) {
    throw makeError(404, 'Inquiry not found');
  }
  return inquiry;
};

// is this user the renter or the landlord of the inquiry
const isRenter = (inquiry, user) => inquiry.renter.toString() === user._id.toString();
const isLandlord = (inquiry, user) => inquiry.landlord.toString() === user._id.toString();

// POST /api/inquiries, a renter asks about an available listing
const create = async (body, user) => {
  const { listing: listingId, message } = body;

  if (!mongoose.isValidObjectId(listingId)) {
    throw makeError(400, 'Invalid listing id');
  }
  const listing = await Listing.findById(listingId);
  if (!listing) {
    throw makeError(404, 'Listing not found');
  }
  if (listing.status !== 'available') {
    throw makeError(400, 'This place is already taken');
  }
  if (listing.owner.toString() === user._id.toString()) {
    throw makeError(400, 'You cannot send an inquiry about your own listing');
  }

  // the landlord is copied from the listing so "inquiries on my listings" is one simple query
  return await Inquiry.create({ listing: listing._id, renter: user._id, landlord: listing.owner, message });
};

// GET /api/inquiries/received for the logged in landlord
const received = async (user) => {
  const items = await Inquiry.find({ landlord: user._id })
    .sort({ createdAt: -1 })
    .populate('listing', 'title area')
    .populate('renter', 'name phone email');
  return { items };
};

// GET /api/inquiries/sent for the logged in renter
const sent = async (user) => {
  const items = await Inquiry.find({ renter: user._id })
    .sort({ createdAt: -1 })
    .populate('listing', 'title area')
    .populate('landlord', 'name phone');
  return { items };
};

// GET /api/inquiries/:id, only its renter or landlord
const get = async (id, user) => {
  const inquiry = await findInquiry(id);
  if (!isRenter(inquiry, user) && !isLandlord(inquiry, user)) {
    throw makeError(403, 'You can only see your own inquiries');
  }
  await inquiry.populate([
    { path: 'listing', select: 'title area pricePerMonth' },
    { path: 'renter', select: 'name phone email' },
    { path: 'landlord', select: 'name phone' },
  ]);
  return inquiry;
};

// PATCH /api/inquiries/:id
// the renter can change the message while it is new, the landlord can change the status
const update = async (id, body, user) => {
  const inquiry = await findInquiry(id);

  if (isRenter(inquiry, user)) {
    if (body.message === undefined) {
      throw makeError(400, 'Message is required');
    }
    if (inquiry.status !== 'new') {
      throw makeError(400, 'You can only edit a message while it is new');
    }
    inquiry.message = body.message;
  } else if (isLandlord(inquiry, user)) {
    // a landlord can only answer an inquiry, not set it back to new
    if (body.status !== 'replied' && body.status !== 'closed') {
      throw makeError(400, 'Status must be replied or closed');
    }
    inquiry.status = body.status;
  } else {
    throw makeError(403, 'You can only change your own inquiries');
  }

  await inquiry.save();
  return inquiry;
};

// DELETE /api/inquiries/:id, only the renter who sent it
const remove = async (id, user) => {
  const inquiry = await findInquiry(id);
  if (!isRenter(inquiry, user)) {
    throw makeError(403, 'Only the renter who sent it can delete it');
  }
  await inquiry.deleteOne();
};

module.exports = { create, received, sent, get, update, remove };
