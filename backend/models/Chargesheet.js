const mongoose = require('mongoose');

const chargesheetSchema = new mongoose.Schema({
  caseId: {
    type: String,
    required: [true, 'Case ID is required'],
    unique: true,
    trim: true,
    uppercase: true,
    match: [/^[A-Z0-9-_]+$/, 'Case ID can only contain letters, numbers, hyphens, and underscores']
  },
  date: {
    type: Date,
    required: [true, 'Crime date is required'],
    validate: {
      validator: function(value) {
        return value <= new Date();
      },
      message: 'Crime date cannot be in the future'
    }
  },
  crimeType: {
    type: String,
    required: [true, 'Crime type is required'],
    trim: true,
    enum: [
      'Burglary',
      'Theft',
      'Robbery',
      'Fraud',
      'Assault',
      'Murder',
      'Drug Offense',
      'Cybercrime',
      'Vandalism',
      'Arson',
      'Kidnapping',
      'Domestic Violence',
      'Traffic Violation',
      'Other'
    ]
  },
  summary: {
    type: String,
    required: [true, 'Case summary is required'],
    trim: true,
    minlength: [20, 'Summary must be at least 20 characters long'],
    maxlength: [1500, 'Summary cannot exceed 1500 characters']
  },
  criminalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Criminal',
    required: [true, 'Criminal ID is required']
  },
  status: {
    type: String,
    enum: ['Under Investigation', 'Filed', 'Closed', 'Dismissed'],
    default: 'Filed'
  },
  location: {
    type: String,
    required: [true, 'Crime location is required'],
    trim: true,
    maxlength: [200, 'Location cannot exceed 200 characters']
  },
  evidenceList: [{
    type: {
      type: String,
      required: true,
      enum: ['Physical', 'Digital', 'Documentary', 'Testimonial', 'Other']
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: [200, 'Evidence description cannot exceed 200 characters']
    }
  }],
  witnesses: [{
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, 'Witness name cannot exceed 100 characters']
    },
    contact: {
      type: String,
      trim: true,
      maxlength: [20, 'Contact cannot exceed 20 characters']
    },
    statement: {
      type: String,
      trim: true,
      maxlength: [500, 'Witness statement cannot exceed 500 characters']
    }
  }],
  officerInCharge: {
    type: String,
    required: [true, 'Officer in charge is required'],
    trim: true,
    maxlength: [100, 'Officer name cannot exceed 100 characters']
  },
  filedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for efficient querying
chargesheetSchema.index({ criminalId: 1, date: -1 });
chargesheetSchema.index({ crimeType: 1, date: -1 });

// Static method to get chargesheets by criminal ID
chargesheetSchema.statics.getByCriminalId = function(criminalId, options = {}) {
  const { limit = 10, skip = 0, sortBy = 'date', sortOrder = -1 } = options;
  
  return this.find({ criminalId })
    .sort({ [sortBy]: sortOrder })
    .limit(limit)
    .skip(skip)
    .populate('criminalId', 'name alias');
};

// Static method to get recent cases
chargesheetSchema.statics.getRecentCases = function(days = 30, options = {}) {
  const { limit = 20, skip = 0 } = options;
  const dateLimit = new Date();
  dateLimit.setDate(dateLimit.getDate() - days);
  
  return this.find({ date: { $gte: dateLimit } })
    .sort({ date: -1 })
    .limit(limit)
    .skip(skip)
    .populate('criminalId', 'name alias photoUrl');
};

// Virtual field to calculate days since the crime
chargesheetSchema.virtual('daysSinceCrime').get(function() {
  const today = new Date();
  const crimeDate = new Date(this.date);
  const diffTime = Math.abs(today - crimeDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Ensure virtual fields are serialized
chargesheetSchema.set('toJSON', { virtuals: true });
chargesheetSchema.set('toObject', { virtuals: true });

const Chargesheet = mongoose.model('Chargesheet', chargesheetSchema);

module.exports = Chargesheet;