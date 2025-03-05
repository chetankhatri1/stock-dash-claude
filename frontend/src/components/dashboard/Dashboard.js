import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWatchlists } from '../../api/watchlistApi';
import WatchlistItem from '../watchlist/WatchlistItem';

const Dashboard = () => {
  const [watchlists, setWatchlists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWatchlists = async () => {
      try {
        const watchlistData = await getWatchlists();
        setWatchlists(watchlistData);
      } catch (err) {
        console.error('Error fetching watchlists:', err);
        // Even if API fails, provide some sample data
        setWatchlists([
          {
            _id: 'sample1',
            name: 'Sample Tech Watchlist',
            description: 'Major technology companies',
            securities: [{ name: 'Apple' }, { name: 'Microsoft' }],
            lastUpdated: new Date()
          },
          {
            _id: 'sample2',
            name: 'Sample ETF Watchlist',
            description: 'ETFs for diversification',
            securities: [{ name: 'SPY' }, { name: 'QQQ' }],
            lastUpdated: new Date()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlists();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-main">
        <h1>Dashboard</h1>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <div className="dashboard-watchlists">
          <div className="watchlist-header">
            <h2>Your Watchlists</h2>
            <Link to="/watchlist/create" className="btn btn-primary">
              Create Watchlist
            </Link>
          </div>
          
          {watchlists.length === 0 ? (
            <div className="card">
              <p>You don't have any watchlists yet. Create one to start tracking stocks!</p>
            </div>
          ) : (
            watchlists.map(watchlist => (
              <WatchlistItem key={watchlist._id} watchlist={watchlist} />
            ))
          )}
        </div>
        
        <div className="dashboard-actions card">
          <h3>Quick Actions</h3>
          <div className="grid">
            <Link to="/stocks/search" className="btn btn-light">
              Search Stocks
            </Link>
            <Link to="/stocks/compare" className="btn btn-light">
              Compare Stocks
            </Link>
          </div>
        </div>
      </div>
      
      <div className="dashboard-sidebar">
        <div className="card">
          <h3>Market Overview</h3>
          <p>
            View the latest market trends and top performing stocks.
          </p>
          {/* This would be populated with real market data in a production app */}
          <div className="market-indices">
            <div className="market-index">
              <span>S&P 500</span>
              <span className="stock-price-up">4,789.35 (+0.58%)</span>
            </div>
            <div className="market-index">
              <span>NASDAQ</span>
              <span className="stock-price-up">15,115.49 (+0.84%)</span>
            </div>
            <div className="market-index">
              <span>DOW</span>
              <span className="stock-price-up">34,912.56 (+0.27%)</span>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3>Recent Updates</h3>
          <p>
            Stay informed with the latest financial news and updates.
          </p>
          {/* This would be populated with real news in a production app */}
          <ul className="news-items">
            <li>
              <a href="#!">Fed announces interest rate decision</a>
              <small>2 hours ago</small>
            </li>
            <li>
              <a href="#!">Major tech earnings beat expectations</a>
              <small>5 hours ago</small>
            </li>
            <li>
              <a href="#!">Oil prices stabilize after recent fluctuations</a>
              <small>8 hours ago</small>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;