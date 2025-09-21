const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin, requireAuth } = require('../middleware/auth');
const {
  createChargesheet,
  getChargesheetById,
  getChargesheetsByCriminal,
  updateChargesheet,
  deleteChargesheet,
  getRecentCases,
  getAllChargesheets
} = require('../controllers/chargesheetController');

// @route   GET /api/chargesheets/recent
// @desc    Get recent cases
// @access  Private (Officer and Admin)
router.get('/recent', authenticateToken, requireAuth, getRecentCases);

// @route   GET /api/chargesheets/all
// @desc    Get all chargesheets (for management)
// @access  Private (Admin only)
router.get('/all', authenticateToken, requireAdmin, getAllChargesheets);

// @route   GET /api/chargesheets/criminal/:criminalId
// @desc    Get chargesheets by criminal ID
// @access  Private (Officer and Admin)
router.get('/criminal/:criminalId', authenticateToken, requireAuth, getChargesheetsByCriminal);

// @route   GET /api/chargesheets/:id
// @desc    Get chargesheet by ID
// @access  Private (Officer and Admin)
router.get('/:id', authenticateToken, requireAuth, getChargesheetById);

// @route   POST /api/chargesheets
// @desc    Create new chargesheet
// @access  Private (Admin only)
router.post('/', authenticateToken, requireAdmin, createChargesheet);

// @route   PUT /api/chargesheets/:id
// @desc    Update chargesheet
// @access  Private (Admin only)
router.put('/:id', authenticateToken, requireAdmin, updateChargesheet);

// @route   DELETE /api/chargesheets/:id
// @desc    Delete chargesheet
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, deleteChargesheet);

module.exports = router;