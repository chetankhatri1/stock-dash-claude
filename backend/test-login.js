const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import User model
const User = require('./models/User');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

async function testLogin() {
  try {
    // Find the demo user
    const user = await User.findOne({ username: 'demo' });
    if (!user) {
      console.log('User not found');
      await mongoose.disconnect();
      return;
    }

    console.log('User found:', {
      id: user._id,
      username: user.username,
      passwordHash: user.password.substring(0, 15) + '...',
      createdAt: user.createdAt
    });

    // Test password comparison
    const isPasswordValid = await bcrypt.compare('password123', user.password);
    console.log('Password comparison result:', isPasswordValid);

    if (!isPasswordValid) {
      // Create a new password hash for comparison
      const salt = await bcrypt.genSalt(10);
      const newHash = await bcrypt.hash('password123', salt);
      console.log('New password hash:', newHash.substring(0, 15) + '...');
      
      // Update user password
      user.password = newHash;
      await user.save();
      console.log('Updated user password in database');
    }

    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (err) {
    console.error('Error:', err);
    await mongoose.disconnect();
  }
}

testLogin();