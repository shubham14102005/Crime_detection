const Chargesheet = require('../models/Chargesheet');
const Criminal = require('../models/Criminal');

// Create new chargesheet (Admin only)
const createChargesheet = async (req, res) => {
  try {
    const { 
      caseId, 
      date, 
      crimeType, 
      summary, 
      criminalId, 
      location,
      evidenceList,
      witnesses,
      officerInCharge 
    } = req.body;

    // Verify that the criminal exists
    const criminal = await Criminal.findById(criminalId);
    if (!criminal) {
      return res.status(404).json({
        message: 'Criminal not found',
        error: 'Cannot create chargesheet for non-existent criminal'
      });
    }

    // Create new chargesheet
    const newChargesheet = new Chargesheet({
      caseId: caseId.toUpperCase(),
      date: new Date(date),
      crimeType,
      summary,
      criminalId,
      location,
      evidenceList: evidenceList || [],
      witnesses: witnesses || [],
      officerInCharge,
      filedBy: req.user.id
    });

    const savedChargesheet = await newChargesheet.save();
    await savedChargesheet.populate('criminalId', 'name alias');
    await savedChargesheet.populate('filedBy', 'username fullName');

    res.status(201).json({
      message: 'Chargesheet created successfully',
      chargesheet: savedChargesheet
    });

  } catch (error) {
    console.error('Create chargesheet error:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', ')
      });
    }

    // Handle duplicate key error for caseId
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Case ID already exists',
        error: 'A chargesheet with this Case ID already exists'
      });
    }

    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid criminal ID',
        error: 'Please provide a valid criminal ID'
      });
    }

    res.status(500).json({
      message: 'Failed to create chargesheet',
      error: 'Internal server error'
    });
  }
};

// Get chargesheet by ID (Officer and Admin)
const getChargesheetById = async (req, res) => {
  try {
    const { id } = req.params;

    const chargesheet = await Chargesheet.findById(id)
      .populate('criminalId', 'name alias photoUrl dob');

    if (!chargesheet) {
      return res.status(404).json({
        message: 'Chargesheet not found',
        error: 'No chargesheet with this ID exists'
      });
    }

    res.json({
      message: 'Chargesheet retrieved successfully',
      chargesheet: chargesheet
    });

  } catch (error) {
    console.error('Get chargesheet by ID error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid chargesheet ID',
        error: 'Please provide a valid chargesheet ID'
      });
    }

    res.status(500).json({
      message: 'Failed to retrieve chargesheet',
      error: 'Internal server error'
    });
  }
};

// Get chargesheets by criminal ID (Officer and Admin)
const getChargesheetsByCriminal = async (req, res) => {
  try {
    const { criminalId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    // Verify criminal exists
    const criminal = await Criminal.findById(criminalId);
    if (!criminal) {
      return res.status(404).json({
        message: 'Criminal not found',
        error: 'No criminal record with this ID exists'
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const chargesheets = await Chargesheet.getByCriminalId(criminalId, {
      limit: parseInt(limit),
      skip: skip
    });

    const totalChargesheets = await Chargesheet.countDocuments({ criminalId });

    res.json({
      message: 'Chargesheets retrieved successfully',
      chargesheets: chargesheets,
      criminal: {
        id: criminal._id,
        name: criminal.name,
        alias: criminal.alias
      },
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalChargesheets / parseInt(limit)),
        totalResults: totalChargesheets,
        resultsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get chargesheets by criminal error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid criminal ID',
        error: 'Please provide a valid criminal ID'
      });
    }

    res.status(500).json({
      message: 'Failed to retrieve chargesheets',
      error: 'Internal server error'
    });
  }
};

// Update chargesheet (Admin only)
const updateChargesheet = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Convert date string to Date if provided
    if (updateData.date) {
      updateData.date = new Date(updateData.date);
    }

    // Convert caseId to uppercase if provided
    if (updateData.caseId) {
      updateData.caseId = updateData.caseId.toUpperCase();
    }

    const updatedChargesheet = await Chargesheet.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('criminalId', 'name alias');

    if (!updatedChargesheet) {
      return res.status(404).json({
        message: 'Chargesheet not found',
        error: 'No chargesheet with this ID exists'
      });
    }

    res.json({
      message: 'Chargesheet updated successfully',
      chargesheet: updatedChargesheet
    });

  } catch (error) {
    console.error('Update chargesheet error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid chargesheet ID',
        error: 'Please provide a valid chargesheet ID'
      });
    }

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', ')
      });
    }

    // Handle duplicate key error for caseId
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Case ID already exists',
        error: 'A chargesheet with this Case ID already exists'
      });
    }

    res.status(500).json({
      message: 'Failed to update chargesheet',
      error: 'Internal server error'
    });
  }
};

// Delete chargesheet (Admin only)
const deleteChargesheet = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedChargesheet = await Chargesheet.findByIdAndDelete(id);

    if (!deletedChargesheet) {
      return res.status(404).json({
        message: 'Chargesheet not found',
        error: 'No chargesheet with this ID exists'
      });
    }

    res.json({
      message: 'Chargesheet deleted successfully',
      deletedChargesheet: {
        id: deletedChargesheet._id,
        caseId: deletedChargesheet.caseId
      }
    });

  } catch (error) {
    console.error('Delete chargesheet error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid chargesheet ID',
        error: 'Please provide a valid chargesheet ID'
      });
    }

    res.status(500).json({
      message: 'Failed to delete chargesheet',
      error: 'Internal server error'
    });
  }
};

// Get recent cases (Officer and Admin)
const getRecentCases = async (req, res) => {
  try {
    const { days = 30, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const recentCases = await Chargesheet.getRecentCases(parseInt(days), {
      limit: parseInt(limit),
      skip: skip
    });

    const dateLimit = new Date();
    dateLimit.setDate(dateLimit.getDate() - parseInt(days));
    const totalRecentCases = await Chargesheet.countDocuments({
      date: { $gte: dateLimit }
    });

    res.json({
      message: 'Recent cases retrieved successfully',
      cases: recentCases,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalRecentCases / parseInt(limit)),
        totalResults: totalRecentCases,
        resultsPerPage: parseInt(limit)
      },
      dateRange: {
        from: dateLimit,
        to: new Date(),
        days: parseInt(days)
      }
    });

  } catch (error) {
    console.error('Get recent cases error:', error);
    res.status(500).json({
      message: 'Failed to retrieve recent cases',
      error: 'Internal server error'
    });
  }
};

// Get all chargesheets (Admin only, for management purposes)
const getAllChargesheets = async (req, res) => {
  try {
    const { page = 1, limit = 20, crimeType, status } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build filter object
    const filter = {};
    if (crimeType) filter.crimeType = crimeType;
    if (status) filter.status = status;

    const chargesheets = await Chargesheet.find(filter)
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .populate('criminalId', 'name alias photoUrl');

    const totalChargesheets = await Chargesheet.countDocuments(filter);

    res.json({
      message: 'Chargesheets retrieved successfully',
      chargesheets: chargesheets,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalChargesheets / parseInt(limit)),
        totalResults: totalChargesheets,
        resultsPerPage: parseInt(limit)
      },
      filters: { crimeType, status }
    });

  } catch (error) {
    console.error('Get all chargesheets error:', error);
    res.status(500).json({
      message: 'Failed to retrieve chargesheets',
      error: 'Internal server error'
    });
  }
};

module.exports = {
  createChargesheet,
  getChargesheetById,
  getChargesheetsByCriminal,
  updateChargesheet,
  deleteChargesheet,
  getRecentCases,
  getAllChargesheets
};