const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Criminal = require('./models/Criminal');
const Chargesheet = require('./models/Chargesheet');

async function setupDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crime_detection');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await User.deleteMany({});
    await Criminal.deleteMany({});
    await Chargesheet.deleteMany({});
    console.log('✅ Cleared existing data');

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

    // Create a sample criminal record for testing
    console.log('👤 Creating sample criminal record...');
    const sampleCriminal = new Criminal({
      name: 'John Doe',
      aliases: ['Johnny', 'JD'],
      dateOfBirth: new Date('1985-05-15'),
      address: {
        street: '123 Crime Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001'
      },
      physicalDescription: {
        height: '5\'8\"',
        weight: '70 kg',
        eyeColor: 'Brown',
        hairColor: 'Black',
        distinguishingMarks: 'Scar on left cheek'
      },
      fingerprints: {
        type: 'Whorl',
        points: ['Point1', 'Point2', 'Point3']
      },
      modusOperandi: {
        crimeTypes: ['Theft', 'Burglary'],
        methods: ['Breaking and entering', 'Lock picking'],
        tools: ['Crowbar', 'Lock picks'],
        timePattern: 'Night time',
        locationPattern: 'Residential areas'
      },
      criminalHistory: [{
        caseNumber: 'CASE001',
        crimeType: 'Theft',
        date: new Date('2023-01-15'),
        location: 'Mumbai',
        status: 'Convicted',
        sentence: '2 years imprisonment'
      }]
    });

    await sampleCriminal.save();
    console.log('✅ Sample criminal record created');

    // Create a sample chargesheet
    console.log('📄 Creating sample chargesheet...');
    const sampleChargesheet = new Chargesheet({
      caseId: 'CS001',
      criminalId: sampleCriminal._id,
      charges: ['Section 379 - Theft', 'Section 457 - Burglary'],
      filedDate: new Date(),
      court: 'Mumbai Sessions Court',
      prosecutor: 'Public Prosecutor',
      status: 'Filed',
      evidence: ['CCTV footage', 'Fingerprints', 'Witness testimony']
    });

    await sampleChargesheet.save();
    console.log('✅ Sample chargesheet created');

    console.log('\n🎉 Database setup completed successfully!');
    console.log('🌐 You can now start the application and login with:');
    console.log('   Username: admin');
    console.log('   Password: Admin@123');
    
  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('📡 Database connection closed');
    process.exit(0);
  }
}

setupDatabase();