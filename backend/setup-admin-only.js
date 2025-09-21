const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import User model
const User = require('./models/User');

async function setupAdmin() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crime_detection');
    console.log('✅ Connected to MongoDB');

    // Clear existing users
    console.log('🧹 Clearing existing users...');
    await User.deleteMany({});
    console.log('✅ Cleared existing users');

    // Create admin user
    console.log('👤 Creating admin user...');
    const hashedPassword = await bcrypt.hash('Admin@123', 12);
    
    const adminUser = new User({
      username: 'admin',
      password: hashedPassword,
      email: 'admin@crimedetection.gov',
      fullName: 'System Administrator',
      role: 'Admin',
      employeeId: 'ADMIN001',
      department: 'IT Administration',
      isActive: true
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully');
    console.log('📋 Admin credentials:');
    console.log('   Username: admin');
    console.log('   Password: Admin@123');
    console.log('   Role: Admin');

    console.log('\n🎉 Admin setup completed successfully!');
    console.log('🌐 You can now start the application and login');
    
  } catch (error) {
    console.error('❌ Error setting up admin:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('📡 Database connection closed');
    process.exit(0);
  }
}

setupAdmin();