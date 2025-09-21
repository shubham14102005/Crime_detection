const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin, requireSeniorAccess, requireAuth } = require('../middleware/auth');
const {
  searchCriminals,
  getCriminalById,
  createCriminal,
  updateCriminal,
  deleteCriminal,
  getAllCriminals
} = require('../controllers/criminalController');

// @route   GET /api/criminals/search
// @desc    Search criminals by M.O. keywords
// @access  Private (Officer and Admin)
router.get('/search', authenticateToken, requireAuth, searchCriminals);

// @route   GET /api/criminals/all
// @desc    Get all criminals (for management)
// @access  Private (Admin only)
router.get('/all', authenticateToken, requireAdmin, getAllCriminals);

// @route   GET /api/criminals/:id
// @desc    Get criminal by ID with chargesheets
// @access  Private (All authenticated users)
router.get('/:id', authenticateToken, requireAuth, getCriminalById);

// @route   POST /api/criminals
// @desc    Create new criminal profile
// @access  Private (Admin, Senior DYSP, SP only)
router.post('/', authenticateToken, requireSeniorAccess, createCriminal);

// @route   PUT /api/criminals/:id
// @desc    Update criminal profile
// @access  Private (Admin, Senior DYSP, SP only)
router.put('/:id', authenticateToken, requireSeniorAccess, updateCriminal);

// @route   DELETE /api/criminals/:id
// @desc    Soft delete criminal profile
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, deleteCriminal);

module.exports = router;