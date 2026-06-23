const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Admin Seeding');

    const adminEmail = 'vamsireddy@gmail.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin user already exists. Updating role to admin...');
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('Admin role ensured.');
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('vamsi@6524', salt);
      
      const adminUser = new User({
        name: 'Vamsi Reddy',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin'
      });

      await adminUser.save();
      console.log('Master Admin account created successfully!');
    }

    mongoose.disconnect();
  } catch (err) {
    console.error('Error seeding admin:', err);
    mongoose.disconnect();
  }
};

seedAdmin();
