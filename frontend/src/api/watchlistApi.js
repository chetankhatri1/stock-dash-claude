import axios from 'axios';
import { API_URL } from '../config';

// Set auth token for requests
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['x-auth-token'] = token;
  } else {
    delete axios.defaults.headers.common['x-auth-token'];
  }
};

// Get all watchlists
export const getWatchlists = async () => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.get(`${API_URL}/api/watchlist`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get a single watchlist by ID
export const getWatchlistById = async (id) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.get(`${API_URL}/api/watchlist/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Create a new watchlist
export const createWatchlist = async (watchlistData) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.post(`${API_URL}/api/watchlist`, watchlistData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update a watchlist
export const updateWatchlist = async (id, watchlistData) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.put(`${API_URL}/api/watchlist/${id}`, watchlistData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete a watchlist
export const deleteWatchlist = async (id) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.delete(`${API_URL}/api/watchlist/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Add a stock to a watchlist
export const addStockToWatchlist = async (watchlistId, stockData) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.post(`${API_URL}/api/watchlist/${watchlistId}/stocks`, stockData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Remove a stock from a watchlist
export const removeStockFromWatchlist = async (watchlistId, securityId) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.delete(`${API_URL}/api/watchlist/${watchlistId}/stocks/${securityId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update stock notes in a watchlist
export const updateStockNotes = async (watchlistId, securityId, notes) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.put(`${API_URL}/api/watchlist/${watchlistId}/stocks/${securityId}`, { notes });
    return response.data;
  } catch (error) {
    throw error;
  }
};