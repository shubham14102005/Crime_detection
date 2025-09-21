const mongoose = require('mongoose');

const criminalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Criminal name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  alias: {
    type: String,
    trim: true,
    maxlength: [100, 'Alias cannot exceed 100 characters']
  },
  dob: {
    type: Date,
    required: [true, 'Date of birth is required'],
    validate: {
      validator: function(value) {
        return value <= new Date();
      },
      message: 'Date of birth cannot be in the future'
    }
  },
  photoUrl: {
    type: String,
    default: null,
    validate: {
      validator: function(value) {
        if (!value) return true;
        // Basic URL validation
        const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
        return urlPattern.test(value);
      },
      message: 'Please provide a valid photo URL'
    }
  },
  modusOperandi: {
    type: String,
    required: [true, 'Modus Operandi description is required'],
    trim: true,
    minlength: [10, 'M.O. description must be at least 10 characters long'],
    maxlength: [2000, 'M.O. description cannot exceed 2000 characters']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Create text index on modusOperandi for efficient searching
criminalSchema.index({ 
  modusOperandi: 'text',
  name: 'text',
  alias: 'text'
}, {
  weights: {
    modusOperandi: 3,
    name: 2,
    alias: 1
  }
});

// Instance method to get age
criminalSchema.methods.getAge = function() {
  const today = new Date();
  const birthDate = new Date(this.dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

// Static method to search by M.O. keywords
criminalSchema.statics.searchByMO = function(searchQuery, options = {}) {
  const { limit = 20, skip = 0 } = options;
  
  return this.find(
    {
      $text: { $search: searchQuery },
      isActive: true
    },
    { score: { $meta: 'textScore' } }
  )
  .sort({ score: { $meta: 'textScore' } })
  .limit(limit)
  .skip(skip);
};

const Criminal = mongoose.model('Criminal', criminalSchema);

module.exports = Criminal;