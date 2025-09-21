const Criminal = require('../models/Criminal');
const Chargesheet = require('../models/Chargesheet');

// Search criminals by M.O. keywords (Officer and Admin)
const searchCriminals = async (req, res) => {
  try {
    const { query, page = 1, limit = 20 } = req.query;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({
        message: 'Search query is required',
        error: 'Please provide keywords to search'
      });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Use regex-based search as fallback to text search
    const searchRegex = new RegExp(query.trim(), 'i');
    const searchCriteria = {
      $or: [
        { name: { $regex: searchRegex } },
        { alias: { $regex: searchRegex } },
        { modusOperandi: { $regex: searchRegex } }
      ],
      isActive: true
    };

    let criminals, totalResults;

    try {
      // Try text search first (requires text index)
      criminals = await Criminal.find(
        {
          $text: { $search: query },
          isActive: true
        },
        { score: { $meta: 'textScore' } }
      )
      .sort({ score: { $meta: 'textScore' } })
      .limit(parseInt(limit))
      .skip(skip);

      totalResults = await Criminal.countDocuments({
        $text: { $search: query },
        isActive: true
      });
    } catch (textSearchError) {
      console.log('Text search failed, using regex search:', textSearchError.message);
      // Fallback to regex search
      criminals = await Criminal.find(searchCriteria)
        .limit(parseInt(limit))
        .skip(skip)
        .sort({ createdAt: -1 });

      totalResults = await Criminal.countDocuments(searchCriteria);
    }

    res.json({
      message: 'Search completed successfully',
      results: criminals,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalResults / parseInt(limit)),
        totalResults: totalResults,
        resultsPerPage: parseInt(limit)
      },
      searchQuery: query
    });

  } catch (error) {
    console.error('Search criminals error:', error);
    res.status(500).json({
      message: 'Search failed',
      error: error.message || 'Internal server error'
    });
  }
};

// Get criminal by ID with chargesheets (Officer and Admin)
const getCriminalById = async (req, res) => {
  try {
    const { id } = req.params;

    const criminal = await Criminal.findById(id);
    if (!criminal) {
      return res.status(404).json({
        message: 'Criminal not found',
        error: 'No criminal record with this ID exists'
      });
    }

    // Get chargesheets for this criminal
    const chargesheets = await Chargesheet.getByCriminalId(id, { limit: 50 });

    // Add calculated age
    const criminalData = criminal.toObject();
    criminalData.age = criminal.getAge();

    res.json({
      message: 'Criminal profile retrieved successfully',
      criminal: criminalData,
      chargesheets: chargesheets,
      totalCases: chargesheets.length
    });

  } catch (error) {
    console.error('Get criminal by ID error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid criminal ID',
        error: 'Please provide a valid criminal ID'
      });
    }

    res.status(500).json({
      message: 'Failed to retrieve criminal profile',
      error: 'Internal server error'
    });
  }
};

// Create new criminal profile (Admin only)
const createCriminal = async (req, res) => {
  try {
    const { name, alias, dob, photoUrl, modusOperandi } = req.body;

    // Create new criminal
    const newCriminal = new Criminal({
      name,
      alias,
      dob: new Date(dob),
      photoUrl,
      modusOperandi
    });

    const savedCriminal = await newCriminal.save();

    res.status(201).json({
      message: 'Criminal profile created successfully',
      criminal: {
        ...savedCriminal.toObject(),
        age: savedCriminal.getAge()
      }
    });

  } catch (error) {
    console.error('Create criminal error:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', ')
      });
    }

    res.status(500).json({
      message: 'Failed to create criminal profile',
      error: 'Internal server error'
    });
  }
};

// Update criminal profile (Admin only)
const updateCriminal = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Convert dob string to Date if provided
    if (updateData.dob) {
      updateData.dob = new Date(updateData.dob);
    }

    const updatedCriminal = await Criminal.findByIdAndUpdate(
      id, 
      updateData, 
      { new: true, runValidators: true }
    );

    if (!updatedCriminal) {
      return res.status(404).json({
        message: 'Criminal not found',
        error: 'No criminal record with this ID exists'
      });
    }

    res.json({
      message: 'Criminal profile updated successfully',
      criminal: {
        ...updatedCriminal.toObject(),
        age: updatedCriminal.getAge()
      }
    });

  } catch (error) {
    console.error('Update criminal error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid criminal ID',
        error: 'Please provide a valid criminal ID'
      });
    }

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        message: 'Validation failed',
        error: errors.join(', ')
      });
    }

    res.status(500).json({
      message: 'Failed to update criminal profile',
      error: 'Internal server error'
    });
  }
};

// Soft delete criminal profile (Admin only)
const deleteCriminal = async (req, res) => {
  try {
    const { id } = req.params;

    const criminal = await Criminal.findByIdAndUpdate(
      id, 
      { isActive: false }, 
      { new: true }
    );

    if (!criminal) {
      return res.status(404).json({
        message: 'Criminal not found',
        error: 'No criminal record with this ID exists'
      });
    }

    res.json({
      message: 'Criminal profile deactivated successfully',
      criminal: criminal
    });

  } catch (error) {
    console.error('Delete criminal error:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid criminal ID',
        error: 'Please provide a valid criminal ID'
      });
    }

    res.status(500).json({
      message: 'Failed to deactivate criminal profile',
      error: 'Internal server error'
    });
  }
};

// Get all criminals (Admin only, for management purposes)
const getAllCriminals = async (req, res) => {
  try {
    const { page = 1, limit = 20, includeInactive = false } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const filter = includeInactive === 'true' ? {} : { isActive: true };

    const criminals = await Criminal.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const totalCriminals = await Criminal.countDocuments(filter);

    const criminalsWithAge = criminals.map(criminal => ({
      ...criminal.toObject(),
      age: criminal.getAge()
    }));

    res.json({
      message: 'Criminals retrieved successfully',
      criminals: criminalsWithAge,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalCriminals / parseInt(limit)),
        totalResults: totalCriminals,
        resultsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get all criminals error:', error);
    res.status(500).json({
      message: 'Failed to retrieve criminals',
      error: 'Internal server error'
    });
  }
};

module.exports = {
  searchCriminals,
  getCriminalById,
  createCriminal,
  updateCriminal,
  deleteCriminal,
  getAllCriminals
};