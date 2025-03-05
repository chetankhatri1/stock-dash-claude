import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStockBySymbol, fetchAndUpdateStock, formatFinancialData } from '../../api/stockApi';
import { getWatchlists, addStockToWatchlist } from '../../api/watchlistApi';
import { METRIC_CATEGORIES } from '../../config';
import Chart from 'chart.js/auto';
import { Line } from 'react-chartjs-2';

const StockDetail = () => {
  const { symbol } = useParams();
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [watchlists, setWatchlists] = useState([]);
  const [selectedWatchlist, setSelectedWatchlist] = useState('');
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [addToWatchlistSuccess, setAddToWatchlistSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch stock data
        const stockData = await getStockBySymbol(symbol);
        setStock(stockData);
        
        // Fetch watchlists for "Add to Watchlist" functionality
        const watchlistsData = await getWatchlists();
        setWatchlists(watchlistsData);
        
        if (watchlistsData.length > 0) {
          setSelectedWatchlist(watchlistsData[0]._id);
        }
        
        setError(null);
      } catch (err) {
        setError('Error loading stock data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [symbol]);

  const handleUpdateData = async () => {
    try {
      setLoading(true);
      await fetchAndUpdateStock(symbol);
      const updatedStock = await getStockBySymbol(symbol);
      setStock(updatedStock);
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (err) {
      setError('Error updating stock data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWatchlist = async () => {
    if (!selectedWatchlist) return;
    
    try {
      await addStockToWatchlist(selectedWatchlist, {
        stockId: stock._id,
        notes: ''
      });
      setAddToWatchlistSuccess(true);
      setTimeout(() => setAddToWatchlistSuccess(false), 3000);
    } catch (err) {
      setError('Error adding stock to watchlist');
    }
  };

  // Prepare chart data for stock price history
  const getChartData = () => {
    if (!stock || !stock.historicalPrices || stock.historicalPrices.length === 0) {
      return null;
    }

    // Sort by date ascending
    const sortedPrices = [...stock.historicalPrices].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    return {
      labels: sortedPrices.map(price => new Date(price.date).toLocaleDateString()),
      datasets: [
        {
          label: 'Closing Price',
          data: sortedPrices.map(price => price.close),
          fill: false,
          backgroundColor: '#0a66c2',
          borderColor: '#0a66c2',
        }
      ]
    };
  };

  const chartOptions = {
    scales: {
      y: {
        title: {
          display: true,
          text: 'Price'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Date'
        }
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        enabled: true
      }
    },
    responsive: true,
    maintainAspectRatio: false
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!stock) {
    return <div className="alert alert-info">Stock not found</div>;
  }

  return (
    <div className="stock-detail">
      <div className="stock-header">
        <div className="stock-title">
          <h1>{stock.symbol} - {stock.name}</h1>
          <div className="stock-meta">
            <span>{stock.exchange}</span>
            <span>{stock.assetType}</span>
          </div>
        </div>
        
        <div className="stock-actions">
          <button onClick={handleUpdateData} className="btn btn-primary">
            Update Data
          </button>
          
          {watchlists.length > 0 && (
            <div className="add-to-watchlist">
              <select
                value={selectedWatchlist}
                onChange={e => setSelectedWatchlist(e.target.value)}
              >
                {watchlists.map(watchlist => (
                  <option key={watchlist._id} value={watchlist._id}>
                    {watchlist.name}
                  </option>
                ))}
              </select>
              <button onClick={handleAddToWatchlist} className="btn btn-secondary">
                Add to Watchlist
              </button>
            </div>
          )}
        </div>
      </div>
      
      {updateSuccess && (
        <div className="alert alert-success">
          Stock data updated successfully!
        </div>
      )}
      
      {addToWatchlistSuccess && (
        <div className="alert alert-success">
          Stock added to watchlist successfully!
        </div>
      )}
      
      <div className="stock-overview card">
        <h2>Overview</h2>
        <div className="stock-price-large">
          {stock.financialData?.price ? (
            <>
              <div className="current-price-large">
                {stock.financialData.currency || '$'}{' '}
                {stock.financialData.price.toFixed(2)}
              </div>
              <div className="price-change-large">
                {stock.financialData.priceChangeDay > 0 ? '▲' : '▼'}{' '}
                {Math.abs(stock.financialData.priceChangeDay || 0).toFixed(2)}%
              </div>
            </>
          ) : (
            'Price data not available'
          )}
        </div>
        
        <div className="overview-metrics">
          <div className="metric-item">
            <span className="metric-label">Market Cap</span>
            <span className="metric-value">
              {stock.financialData?.marketCap
                ? `${(stock.financialData.marketCap / 1000000000).toFixed(2)}B`
                : 'N/A'}
            </span>
          </div>
          
          <div className="metric-item">
            <span className="metric-label">P/E Ratio</span>
            <span className="metric-value">
              {formatFinancialData(stock.financialData?.priceToEarnings, 'decimal')}
            </span>
          </div>
          
          <div className="metric-item">
            <span className="metric-label">EPS</span>
            <span className="metric-value">
              {formatFinancialData(stock.financialData?.earningsPerShare, 'currency')}
            </span>
          </div>
          
          <div className="metric-item">
            <span className="metric-label">Dividend Yield</span>
            <span className="metric-value">
              {formatFinancialData(stock.financialData?.dividendYield, 'percentage')}
            </span>
          </div>
        </div>
      </div>
      
      {getChartData() && (
        <div className="chart-container" style={{ height: '400px' }}>
          <h2>Price History</h2>
          <Line data={getChartData()} options={chartOptions} />
        </div>
      )}
      
      <div className="metrics-container">
        <h2>Financial Metrics</h2>
        
        {Object.entries(METRIC_CATEGORIES).map(([categoryKey, category]) => (
          <div key={categoryKey} className="metric-category card">
            <h3>{category.name}</h3>
            <p>{category.description}</p>
            
            <div className="metrics-grid">
              {Object.entries(category.metrics).map(([metricKey, metric]) => (
                <div key={metricKey} className="metric-item">
                  <div className="metric-name" title={metric.description}>
                    {metric.name}
                  </div>
                  <div className="metric-value">
                    {formatFinancialData(
                      stock.financialData?.[metricKey],
                      metric.format
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {stock.assetType === 'ETF' && stock.etfSpecificData && (
        <div className="etf-data card">
          <h2>ETF Details</h2>
          
          <div className="etf-overview">
            <div className="metric-item">
              <span className="metric-label">Expense Ratio</span>
              <span className="metric-value">
                {formatFinancialData(stock.etfSpecificData.expenseRatio, 'percentage')}
              </span>
            </div>
            
            <div className="metric-item">
              <span className="metric-label">Net Asset Value (NAV)</span>
              <span className="metric-value">
                {formatFinancialData(stock.etfSpecificData.nav, 'currency')}
              </span>
            </div>
            
            <div className="metric-item">
              <span className="metric-label">AUM</span>
              <span className="metric-value">
                {stock.etfSpecificData.aum
                  ? `${(stock.etfSpecificData.aum / 1000000000).toFixed(2)}B`
                  : 'N/A'}
              </span>
            </div>
            
            <div className="metric-item">
              <span className="metric-label">Category</span>
              <span className="metric-value">
                {stock.etfSpecificData.category || 'N/A'}
              </span>
            </div>
          </div>
          
          {stock.etfSpecificData.holdings && stock.etfSpecificData.holdings.length > 0 && (
            <div className="etf-holdings">
              <h3>Top Holdings</h3>
              <table className="holdings-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Name</th>
                    <th>Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {stock.etfSpecificData.holdings.map((holding, index) => (
                    <tr key={index}>
                      <td>
                        <Link to={`/stocks/${holding.symbol}`}>
                          {holding.symbol}
                        </Link>
                      </td>
                      <td>{holding.name}</td>
                      <td>{formatFinancialData(holding.weight, 'percentage')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StockDetail;