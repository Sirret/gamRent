// handles inquiry requests and sends responses
const inquiryService = require('../services/inquiryService');

// POST /api/inquiries
const createInquiry = async (req, res) => {
  try {
    const inquiry = await inquiryService.create(req.body, req.user);
    res.status(201).json(inquiry);
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

// GET /api/inquiries/received
const getReceived = async (req, res) => {
  try {
    const result = await inquiryService.received(req.user);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

// GET /api/inquiries/sent
const getSent = async (req, res) => {
  try {
    const result = await inquiryService.sent(req.user);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

// GET /api/inquiries/:id
const getInquiry = async (req, res) => {
  try {
    const inquiry = await inquiryService.get(req.params.id, req.user);
    res.status(200).json(inquiry);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

// PATCH /api/inquiries/:id
const updateInquiry = async (req, res) => {
  try {
    const inquiry = await inquiryService.update(req.params.id, req.body, req.user);
    res.status(200).json(inquiry);
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

// DELETE /api/inquiries/:id
const deleteInquiry = async (req, res) => {
  try {
    await inquiryService.remove(req.params.id, req.user);
    res.status(200).json({ message: 'Inquiry deleted' });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

module.exports = { createInquiry, getReceived, getSent, getInquiry, updateInquiry, deleteInquiry };
