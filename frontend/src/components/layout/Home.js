import React, { useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useContext(AuthContext);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="home-container">
      <div className="text-center">
        <h1 className="x-large">Stock Analysis Platform</h1>
        <p className="lead">
          Compare global stocks and ETFs across a comprehensive set of financial metrics and ratios
        </p>
        <div className="buttons">
          <Link to="/register" className="btn btn-primary">
            Sign Up
          </Link>
          <Link to="/login" className="btn btn-light">
            Login
          </Link>
        </div>
      </div>
      
      <div className="features">
        <div className="card">
          <h3>Comprehensive Financial Data</h3>
          <p>
            Access over 100 financial metrics and ratios for global stocks and ETFs, including profitability ratios, liquidity ratios, valuation metrics, and more.
          </p>
        </div>
        
        <div className="card">
          <h3>Interactive Visualization</h3>
          <p>
            Analyze securities with dynamic charts and visual tools. Compare multiple stocks side-by-side to identify trends and patterns.
          </p>
        </div>
        
        <div className="card">
          <h3>Custom Watchlists</h3>
          <p>
            Create and manage custom watchlists to track your favorite securities and keep an eye on key metrics that matter to you.
          </p>
        </div>
        
        <div className="card">
          <h3>Regular Data Updates</h3>
          <p>
            Keep your analysis current with regular data updates. Access historical data to track performance over time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;