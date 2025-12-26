const express = require('express');
const { submitEnquiry, getEnquiries } = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/enquiry
// @desc    Submit enquiry form (Free Proposal, Book Consultation)
// @access  Private (user must be logged in)
router.post('/', protect, submitEnquiry);

// @route   GET /api/enquiry
// @desc    Get all enquiries (admin only)
// @access  Private
router.get('/', protect, getEnquiries);

module.exports = router;