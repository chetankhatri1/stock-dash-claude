const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @route   POST api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', authController.register);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', authController.login);

// @route   GET api/auth/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', auth, authController.getProfile);

// @route   GET api/auth/test-login
// @desc    Test login functionality
// @access  Public
router.get('/test-login', async (req, res) => {
  try {
    const user = await User.findOne({ username: 'demo' });
    if (!user) {
      return res.json({ success: false, message: 'User not found' });
    }
    
    const isMatch = await bcrypt.compare('password123', user.password);
    return res.json({ 
      success: isMatch, 
      message: isMatch ? 'Password matches' : 'Password does not match',
      passwordInDB: user.password.substring(0, 10) + '...'
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;