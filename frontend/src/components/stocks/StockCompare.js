import React, { useState, useEffect } from 'react';
import { searchStocks, compareStocks, formatFinancialData } from '../../api/stockApi';
import { METRIC_CATEGORIES } from '../../config';

const StockCompare = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedStocks, setSelectedStocks] = useState([]);
  const [selectedMetrics, setSelectedMetrics] = useState([]);
  const [availableMetrics, setAvailableMetrics] = useState([]);
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize available metrics from config
  useEffect(() => {
    const metrics = [];
    Object.entries(METRIC_CATEGORIES).forEach(([_, category]) => {
      Object.entries(category.metrics).forEach(([metricKey, metric]) => {
        metrics.push({
          key: metricKey,
          name: metric.name,
          format: metric.format,
          description: metric.description,
          category: category.name,
        });
      });
    });
    
    setAvailableMetrics(metrics);
    
    // Pre-select some default metrics for comparison
    setSelectedMetrics([
      'priceToEarnings',
      'priceToBook',
      'priceToSales',
      'returnOnEquity',
      'dividendYield'
    ]);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) return;
    
    try {
      setLoading(true);
      const results = await searchStocks(searchQuery);
      setSearchResults(results);
      setError(null);
    } catch (err) {
      setError('Error searching for stocks');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStock = (stock) => {
    if (selectedStocks.some(s => s._id === stock._id)) {
      return; // Stock already selected
    }
    
    setSelectedStocks([...selectedStocks, stock]);
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleRemoveStock = (stockId) => {
    setSelectedStocks(selectedStocks.filter(stock => stock._id !== stockId));
  };

  const handleMetricChange = (metricKey) => {
    if (selectedMetrics.includes(metricKey)) {
      setSelectedMetrics(selectedMetrics.filter(key => key !== metricKey));
    } else {
      setSelectedMetrics([...selectedMetrics, metricKey]);
    }
  };

  const handleCompare = async () => {
    if (selectedStocks.length < 2) {
      setError('Please select at least 2 stocks to compare');
      return;
    }
    
    try {
      setLoading(true);
      const symbols = selectedStocks.map(stock => stock.symbol);
      const data = await compareStocks(symbols, selectedMetrics);
      setComparisonData(data);
      setError(null);
    } catch (err) {
      setError('Error comparing stocks');
      setComparisonData(null);
    } finally {
      setLoading(false);
    }
  };

  const renderComparisonTable = () => {
    if (!comparisonData || comparisonData.length === 0) return null;
    
    // Group metrics by category
    const metricsByCategory = {};
    selectedMetrics.forEach(metricKey => {
      const metricInfo = availableMetrics.find(m => m.key === metricKey);
      if (!metricInfo) return;
      
      if (!metricsByCategory[metricInfo.category]) {
        metricsByCategory[metricInfo.category] = [];
      }
      
      metricsByCategory[metricInfo.category].push({
        key: metricKey,
        name: metricInfo.name,
        format: metricInfo.format
      });
    });
    
    return (
      <div className="comparison-results">
        <h2>Comparison Results</h2>
        
        <table className="compare-table">
          <thead>
            <tr>
              <th>Metric</th>
              {comparisonData.map(stock => (
                <th key={stock.symbol}>{stock.symbol}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Basic Info */}
            <tr className="category-header">
              <td colSpan={comparisonData.length + 1}>Basic Information</td>
            </tr>
            <tr>
              <td>Name</td>
              {comparisonData.map(stock => (
                <td key={stock.symbol}>{stock.name}</td>
              ))}
            </tr>
            <tr>
              <td>Asset Type</td>
              {comparisonData.map(stock => (
                <td key={stock.symbol}>{stock.assetType}</td>
              ))}
            </tr>
            
            {/* Financial Metrics by Category */}
            {Object.entries(metricsByCategory).map(([category, metrics]) => (
              <React.Fragment key={category}>
                <tr className="category-header">
                  <td colSpan={comparisonData.length + 1}>{category}</td>
                </tr>
                
                {metrics.map(metric => (
                  <tr key={metric.key}>
                    <td title={availableMetrics.find(m => m.key === metric.key)?.description}>
                      {metric.name}
                    </td>
                    
                    {comparisonData.map(stock => (
                      <td key={stock.symbol}>
                        {formatFinancialData(
                          stock.financialData?.[metric.key],
                          metric.format
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="stock-compare">
      <h1>Compare Stocks</h1>
      <p className="lead">
        Select multiple stocks and metrics to compare side by side
      </p>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="compare-container">
        <div className="compare-left">
          <div className="search-section card">
            <h3>Add Stocks to Compare</h3>
            <form onSubmit={handleSearch} className="search-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Search for a stock (e.g., AAPL, Google)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </form>
            
            {loading && (
              <div className="loading">
                <div className="loading-spinner"></div>
              </div>
            )}
            
            {searchResults.length > 0 && (
              <div className="search-results">
                <h4>Search Results</h4>
                <ul className="search-results-list">
                  {searchResults.map(stock => (
                    <li key={stock._id} className="search-result-item">
                      <div className="search-result-info">
                        <strong>{stock.symbol}</strong> - {stock.name}
                      </div>
                      <button
                        onClick={() => handleAddStock(stock)}
                        className="btn btn-sm btn-secondary"
                      >
                        Add
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="metrics-section card">
            <h3>Select Metrics to Compare</h3>
            
            {Object.entries(METRIC_CATEGORIES).map(([categoryKey, category]) => (
              <div key={categoryKey} className="metric-category">
                <h4>{category.name}</h4>
                <div className="metrics-grid">
                  {Object.entries(category.metrics).map(([metricKey, metric]) => (
                    <div key={metricKey} className="metric-checkbox">
                      <label title={metric.description}>
                        <input
                          type="checkbox"
                          checked={selectedMetrics.includes(metricKey)}
                          onChange={() => handleMetricChange(metricKey)}
                        />
                        {metric.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="compare-right">
          <div className="selected-stocks card">
            <h3>Selected Stocks</h3>
            
            {selectedStocks.length === 0 ? (
              <p>No stocks selected yet. Search and add stocks to compare.</p>
            ) : (
              <div className="selected-stocks-list">
                {selectedStocks.map(stock => (
                  <div key={stock._id} className="selected-stock-item">
                    <div className="selected-stock-info">
                      <strong>{stock.symbol}</strong> - {stock.name}
                    </div>
                    <button
                      onClick={() => handleRemoveStock(stock._id)}
                      className="btn btn-sm btn-danger"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            <button
              onClick={handleCompare}
              className="btn btn-primary mt-3"
              disabled={selectedStocks.length < 2 || loading}
            >
              {loading ? 'Loading...' : 'Compare Stocks'}
            </button>
          </div>
          
          {comparisonData && renderComparisonTable()}
        </div>
      </div>
    </div>
  );
};

export default StockCompare;