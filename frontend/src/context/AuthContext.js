import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Always set isAuthenticated to true to bypass login
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [user, setUser] = useState({ username: 'demo' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modified to skip API calls
  useEffect(() => {
    // Set a dummy token to make API calls work
    localStorage.setItem('token', 'dummy-token-no-authentication-required');
    setAuthToken('dummy-token-no-authentication-required');
    // No need to load user, we're already authenticated
  }, []);

  // Register user
  const register = async (formData) => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/register`, formData);
      localStorage.setItem('token', res.data.token);
      setAuthToken(res.data.token);
      loadUser();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      return false;
    }
  };

  // Login user
  const login = async (formData) => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, formData);
      localStorage.setItem('token', res.data.token);
      setAuthToken(res.data.token);
      await loadUser();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      return false;
    }
  };

  // Load user data
  const loadUser = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/auth/profile`);
      setUser(res.data);
      setIsAuthenticated(true);
      setError(null);
    } catch (err) {
      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
      setError(err.response?.data.message || 'Authentication failed');
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  };

  // Set auth token in headers
  const setAuthToken = (token) => {
    if (token) {
      axios.defaults.headers.common['x-auth-token'] = token;
    } else {
      delete axios.defaults.headers.common['x-auth-token'];
    }
  };

  // Clear errors
  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        error,
        register,
        login,
        logout,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};