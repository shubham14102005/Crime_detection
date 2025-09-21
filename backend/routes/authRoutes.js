const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { login, register, getProfile, logout, getAllUsers, updateUserStatus, setupInitialAdmin } = require('../controllers/authController');

// @route   POST /api/auth/login
// @desc    User login
// @access  Public
router.post('/login', login);

// @route   POST /api/auth/setup-admin
// @desc    Initial admin setup (only works if no admin exists)
// @access  Public (one-time only)
router.post('/setup-admin', setupInitialAdmin);

// @route   POST /api/auth/register
// @desc    Register new user (admin only)
// @access  Private (Admin only)
router.post('/register', authenticateToken, requireRole(['Admin']), register);

// @route   GET /api/auth/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', authenticateToken, getProfile);

// @route   GET /api/auth/users
// @desc    Get all users (admin only)
// @access  Private (Admin only)
router.get('/users', authenticateToken, requireRole(['Admin']), getAllUsers);

// @route   PUT /api/auth/users/:userId/status
// @desc    Update user status (admin only)
// @access  Private (Admin only)
router.put('/users/:userId/status', authenticateToken, requireRole(['Admin']), updateUserStatus);

// @route   POST /api/auth/logout
// @desc    User logout
// @access  Private
router.post('/logout', authenticateToken, logout);

module.exports = router;