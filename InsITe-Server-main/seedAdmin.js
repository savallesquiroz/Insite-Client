//Will be removed later -- this is temporary for creating a seed admin
//To use, make sure server is not running, the enter "node seedAdmin.js" in terminal

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
require('dotenv').config();

async function seedAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  const hashed = await bcrypt.hash('yourPassword', 10);
  const admin = new User({
    email: 'admin@example.com',
    passwordHash: hashed,
    role: 'Admin'
  });

  await admin.save();
  console.log('Admin user created');
  await mongoose.disconnect();
}

seedAdmin();
