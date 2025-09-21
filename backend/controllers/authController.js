const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

// Login user
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        message: 'Username and password are required',
        error: 'Missing credentials'
      });
    }

    // Find user by username
    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) {
      return res.status(401).json({
        message: 'Invalid credentials',
        error: 'Username or password is incorrect'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid credentials',
        error: 'Username or password is incorrect'
      });
    }

    // Generate token
    const token = generateToken(user._id);

    // Return user data with token (password excluded by User model toJSON)
    res.json({
      message: 'Login successful',
      user: user,
      token: token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      message: 'Login failed',
      error: 'Internal server error'
    });
  }
};

// Register new user (for development/admin purposes)
const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        message: 'Username and password are required',
        error: 'Missing required fields'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username: username.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists',
        error: 'Username is already taken'
      });
    }

    // Create new user
    const newUser = new User({
      username: username.toLowerCase(),
      password: password,
      role: role || 'Officer'
    });

    const savedUser = await newUser.save();

    // Generate token
    const token = generateToken(savedUser._id);

    res.status(201).json({
      message: 'User registered successfully',
      user: savedUser,
      token: token
    });

  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', ')
      });
    }

    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'User already exists',
        error: 'Username is already taken'
      });
    }

    res.status(500).json({
      message: 'Registration failed',
      error: 'Internal server error'
    });
  }
};

// Get current user profile
const getProfile = async (req, res) => {
  try {
    res.json({
      message: 'Profile retrieved successfully',
      user: req.user
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      message: 'Failed to get profile',
      error: 'Internal server error'
    });
  }
};

// Logout (client-side token removal, server-side cleanup if needed)
const logout = async (req, res) => {
  try {
    // In a more complex implementation, you might blacklist the token
    // For now, we'll just send a success response as token removal happens client-side
    res.json({
      message: 'Logout successful',
      info: 'Token should be removed from client-side storage'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      message: 'Logout failed',
      error: 'Internal server error'
    });
  }
};

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'Admin' } })
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.json({
      message: 'Users retrieved successfully',
      users: users
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      message: 'Failed to retrieve users',
      error: 'Internal server error'
    });
  }
};

// Update user status (Admin only)
const updateUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
        error: 'Invalid user ID'
      });
    }

    res.json({
      message: 'User status updated successfully',
      user: user
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({
      message: 'Failed to update user status',
      error: 'Internal server error'
    });
  }
};

// Initial admin setup (only works if no admin exists)
const setupInitialAdmin = async (req, res) => {
  try {
    // Check if any admin already exists
    const existingAdmin = await User.findOne({ role: 'Admin' });
    if (existingAdmin) {
      return res.status(403).json({
        message: 'Admin already exists',
        error: 'Initial setup already completed'
      });
    }

    const { username, password, fullName, employeeId, department } = req.body;

    // Validate input
    if (!username || !password || !fullName || !employeeId || !department) {
      return res.status(400).json({
        message: 'All fields are required',
        error: 'Missing required fields'
      });
    }

    // Create admin user
    const admin = new User({
      username: username.toLowerCase(),
      password: password,
      role: 'Admin',
      fullName,
      employeeId,
      department,
      isActive: true
    });

    const savedAdmin = await admin.save();

    // Generate token
    const token = generateToken(savedAdmin._id);

    res.status(201).json({
      message: 'Initial admin created successfully',
      user: savedAdmin,
      token: token
    });

  } catch (error) {
    console.error('Initial admin setup error:', error);
    res.status(500).json({
      message: 'Failed to create initial admin',
      error: 'Internal server error'
    });
  }
};

module.exports = {
  login,
  register,
  getProfile,
  logout,
  getAllUsers,
  updateUserStatus,
  setupInitialAdmin
};