const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET
    // No expiration - token never expires
  );
};

// Verify JWT token middleware
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ 
        message: 'Access token is missing', 
        error: 'Authentication required' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return res.status(401).json({ 
        message: 'Invalid token - user not found', 
        error: 'Authentication failed' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        message: 'Invalid token', 
        error: 'Authentication failed' 
      });
    }
    return res.status(500).json({ 
      message: 'Authentication error', 
      error: error.message 
    });
  }
};

// Role-based access control middleware
const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        message: 'Authentication required', 
        error: 'Please login first' 
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Access denied', 
        error: `This operation requires ${allowedRoles.join(' or ')} role` 
      });
    }

    next();
  };
};

// Admin-only middleware
const requireAdmin = requireRole(['Admin']);

// Admin and Senior roles middleware (can add criminals)
const requireSeniorAccess = requireRole(['Admin', 'Senior DYSP', 'SP']);

// All authenticated users (can search/view)
const requireAuth = requireRole(['Admin', 'Officer', 'Senior DYSP', 'SP']);

module.exports = {
  generateToken,
  authenticateToken,
  requireRole,
  requireAdmin,
  requireSeniorAccess,
  requireAuth
};