const mongoose = require('mongoose');
require('dotenv').config();

// Import models to ensure they are registered
const User = require('./models/User');
const Criminal = require('./models/Criminal');
const Chargesheet = require('./models/Chargesheet');

const createDatabase = async () => {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/crime_detection';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    console.log(`📍 Database: ${MONGODB_URI}`);

    // Create collections with proper schemas (this ensures indexes are created)
    console.log('🔨 Creating database structure...');
    
    // This will create the collections and indexes
    await User.createCollection();
    console.log('✅ Users collection created');
    
    await Criminal.createCollection();
    console.log('✅ Criminals collection created');
    
    await Chargesheet.createCollection();
    console.log('✅ Chargesheets collection created');

    console.log('\n🎉 Database structure created successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Manually add admin user through MongoDB or application');
    console.log('2. Start the application: npm run dev');
    console.log('3. Login and add users through the admin panel');

  } catch (error) {
    console.error('❌ Error creating database:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('📡 Disconnected from MongoDB');
    process.exit(0);
  }
};

createDatabase();