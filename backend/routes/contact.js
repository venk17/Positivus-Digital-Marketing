const express = require('express');
const { submitContact, getContacts } = require('../controllers/contactController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Private (user must be logged in)
router.post('/', protect, submitContact);

// @route   GET /api/contact
// @desc    Get all contacts (admin only)
// @access  Private
router.get('/', protect, getContacts);

module.exports = router;