import React from 'react';

// Modified to bypass authentication
const PrivateRoute = ({ children }) => {
  // Always return children, no authentication check
  return children;
};

export default PrivateRoute;