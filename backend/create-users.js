const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

const createUsers = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing users except admin
    await User.deleteMany({ username: { $ne: 'admin' } });
    console.log('🧹 Cleared existing non-admin users');

    const users = [
      // Police Officers
      {
        username: 'officer1',
        password: 'officer123',
        role: 'Officer',
        fullName: 'Rajesh Kumar',
        employeeId: 'OFF001',
        department: 'Crime Investigation Unit',
        isActive: true
      },
      {
        username: 'officer2', 
        password: 'officer123',
        role: 'Officer',
        fullName: 'Priya Sharma',
        employeeId: 'OFF002',
        department: 'Cyber Crime Unit',
        isActive: true
      },
      {
        username: 'officer3',
        password: 'officer123', 
        role: 'Officer',
        fullName: 'Amit Singh',
        employeeId: 'OFF003',
        department: 'Narcotics Control Unit',
        isActive: true
      },
      
      // Senior DYSPs
      {
        username: 'dysp1',
        password: 'dysp123456',
        role: 'Senior DYSP',
        fullName: 'Dr. Suresh Reddy',
        employeeId: 'DYSP001', 
        department: 'Crime Investigation',
        isActive: true
      },
      {
        username: 'dysp2',
        password: 'dysp123456',
        role: 'Senior DYSP', 
        fullName: 'Meera Patel',
        employeeId: 'DYSP002',
        department: 'Special Operations',
        isActive: true
      },
      
      // Superintendents of Police
      {
        username: 'sp1',
        password: 'sp123456',
        role: 'SP',
        fullName: 'Vikram Yadav',
        employeeId: 'SP001',
        department: 'District Police',
        isActive: true
      },
      {
        username: 'sp2', 
        password: 'sp123456',
        role: 'SP',
        fullName: 'Anjali Verma',
        employeeId: 'SP002',
        department: 'Crime Branch',
        isActive: true
      }
    ];

    console.log('👥 Creating users...');
    
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created ${userData.role}: ${userData.fullName} (${userData.username})`);
    }

    console.log('\n🎉 All users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('=====================================');
    console.log('👑 Admin: admin / Admin@123');
    console.log('👮 Officers: officer1, officer2, officer3 / officer123');
    console.log('🎖️ Senior DYSPs: dysp1, dysp2 / dysp123456');
    console.log('⭐ SPs: sp1, sp2 / sp123456');
    console.log('=====================================');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating users:', error);
    process.exit(1);
  }
};

createUsers();