const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  // For development - bypass authentication
  // Find demo user and attach to request
  try {
    const demoUser = await User.findOne({ username: 'demo' });
    if (demoUser) {
      req.user = demoUser;
      return next();
    }
    
    // If no demo user exists, create a mock user object
    req.user = { 
      _id: '000000000000000000000000',
      username: 'demo-bypass',
      createdAt: new Date()
    };
    return next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    req.user = { 
      _id: '000000000000000000000000',
      username: 'demo-bypass',
      createdAt: new Date()
    };
    return next();
  }
};

module.exports = auth;