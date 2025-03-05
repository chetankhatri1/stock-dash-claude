import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { searchStocks, fetchAndUpdateStock, getAllStocks } from '../../api/stockApi';
import StockItem from './StockItem';

const SearchStocks = () => {
  const [query, setQuery] = useState('');
  const [stocks, setStocks] = useState([]);
  const [popularStocks, setPopularStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searching, setSearching] = useState(false);

  // Load popular stocks initially
  useEffect(() => {
    const loadInitialStocks = async () => {
      try {
        const allStocks = await getAllStocks();
        // Show some popular stocks initially
        const popular = allStocks.filter(stock => 
          ['AAPL', 'MSFT', 'GOOG', 'AMZN', 'NVDA'].includes(stock.symbol)
        );
        setPopularStocks(popular);
      } catch (err) {
        console.error('Error loading initial stocks:', err);
        setError('Error loading stocks data');
      } finally {
        setInitialLoading(false);
      }
    };
    
    loadInitialStocks();
  }, []);

  useEffect(() => {
    // Only search if there's actually a query and user stopped typing for 500ms
    const timeoutId = setTimeout(() => {
      if (query.trim() && searching) {
        performSearch();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, searching]);

  const performSearch = async () => {
    setLoading(true);
    try {
      const stocksData = await searchStocks(query);
      setStocks(stocksData);
      setError(null);
    } catch (err) {
      console.error('Search error:', err);
      setError('Error searching stocks');
      setStocks([]);
    } finally {
      setLoading(false);
      setSearching(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearching(true);
  };

  const handleFetchData = async (symbol) => {
    try {
      setLoading(true);
      await fetchAndUpdateStock(symbol);
      setError(null);
      // Re-search to get updated data
      performSearch();
    } catch (err) {
      console.error('Fetch error:', err);
      setError(`Error fetching data for ${symbol}`);
    } finally {
      setLoading(false);
    }
  };

  const renderStockList = (stockList, title) => {
    if (!stockList || stockList.length === 0) return null;
    
    return (
      <div>
        <h2>{title}</h2>
        {stockList.map((stock) => (
          <div key={stock._id} className="search-result-item">
            <StockItem stock={stock} />
            <div className="stock-actions">
              <Link
                to={`/stocks/${stock.symbol}`}
                className="btn btn-primary"
              >
                View Details
              </Link>
              <button
                onClick={() => handleFetchData(stock.symbol)}
                className="btn btn-secondary"
              >
                Update Data
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="search-container">
      <h1>Search Stocks</h1>
      <p className="lead">
        Find stocks and ETFs to analyze and add to your watchlists
      </p>

      <form onSubmit={handleSearch} className="search-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Enter stock symbol or name (e.g., AAPL, Apple)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading || initialLoading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      ) : (
        <div className="search-results">
          {stocks.length > 0 ? (
            renderStockList(stocks, 'Search Results')
          ) : query && !searching ? (
            <div className="no-results">
              <p>No stocks found matching "{query}"</p>
              <p>
                Try one of these popular stocks, or search for another symbol:
              </p>
              <div className="popular-stock-buttons">
                {['AAPL', 'MSFT', 'GOOG', 'AMZN', 'NVDA'].map(symbol => (
                  <button
                    key={symbol}
                    onClick={() => {
                      setQuery(symbol);
                      setSearching(true);
                    }}
                    className="btn btn-outline-primary"
                  >
                    {symbol}
                  </button>
                ))}
              </div>
              <p className="mt-3">
                If you know this stock exists, you can fetch its data:
              </p>
              <button
                onClick={() => handleFetchData(query.toUpperCase())}
                className="btn btn-primary"
              >
                Fetch Data for {query.toUpperCase()}
              </button>
            </div>
          ) : (
            // Show popular stocks when no search is performed
            renderStockList(popularStocks, 'Popular Stocks')
          )}
        </div>
      )}
    </div>
  );
};

export default SearchStocks;