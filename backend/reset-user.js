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

async function resetUser() {
  try {
    // Delete the existing demo user
    await User.deleteOne({ username: 'demo' });
    console.log('Deleted existing demo user');

    // Create salt and hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    // Create a new demo user
    const user = new User({
      username: 'demo',
      password: hashedPassword,
      createdAt: new Date()
    });
    
    // Save the user to the database
    await user.save();
    console.log('Created new demo user:', {
      id: user._id,
      username: user.username,
      passwordHash: user.password.substring(0, 15) + '...',
    });

    // Verify the password works
    const verifyUser = await User.findOne({ username: 'demo' });
    const isPasswordValid = await bcrypt.compare('password123', verifyUser.password);
    console.log('Password verification result:', isPasswordValid);

    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (err) {
    console.error('Error:', err);
    await mongoose.disconnect();
  }
}

resetUser();