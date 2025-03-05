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

// Get all stocks
export const getAllStocks = async () => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.get(`${API_URL}/api/stocks`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get a single stock by symbol
export const getStockBySymbol = async (symbol) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.get(`${API_URL}/api/stocks/${symbol}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Search stocks by query
export const searchStocks = async (query) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.get(`${API_URL}/api/stocks/search?query=${query}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fetch and update stock data
export const fetchAndUpdateStock = async (symbol) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.post(`${API_URL}/api/stocks/${symbol}/fetch`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Compare multiple stocks
export const compareStocks = async (symbols, metrics = []) => {
  try {
    setAuthToken(localStorage.token);
    const response = await axios.post(`${API_URL}/api/stocks/compare`, { symbols, metrics });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Format financial data for display
export const formatFinancialData = (value, format) => {
  if (value === undefined || value === null) {
    return 'N/A';
  }

  switch (format) {
    case 'percentage':
      return `${(value * 100).toFixed(2)}%`;
    case 'currency':
      return `$${value.toFixed(2)}`;
    case 'decimal':
      return value.toFixed(2);
    default:
      return value.toString();
  }
};