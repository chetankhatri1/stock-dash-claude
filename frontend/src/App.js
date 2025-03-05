import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './components/layout/Home';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import StockDetail from './components/stocks/StockDetail';
import StockCompare from './components/stocks/StockCompare';
import SearchStocks from './components/stocks/SearchStocks';
import WatchlistDetail from './components/watchlist/WatchlistDetail';
import CreateWatchlist from './components/watchlist/CreateWatchlist';
import PrivateRoute from './components/routing/PrivateRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/login" element={<Navigate to="/dashboard" />} />
            <Route path="/register" element={<Navigate to="/dashboard" />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/stocks/search"
              element={
                <PrivateRoute>
                  <SearchStocks />
                </PrivateRoute>
              }
            />
            <Route
              path="/stocks/:symbol"
              element={
                <PrivateRoute>
                  <StockDetail />
                </PrivateRoute>
              }
            />
            <Route
              path="/stocks/compare"
              element={
                <PrivateRoute>
                  <StockCompare />
                </PrivateRoute>
              }
            />
            <Route
              path="/watchlist/create"
              element={
                <PrivateRoute>
                  <CreateWatchlist />
                </PrivateRoute>
              }
            />
            <Route
              path="/watchlist/:id"
              element={
                <PrivateRoute>
                  <WatchlistDetail />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;