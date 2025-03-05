import React from 'react';
import PropTypes from 'prop-types';
import { formatFinancialData } from '../../api/stockApi';

const StockItem = ({ stock }) => {
  const {
    symbol,
    name,
    exchange,
    assetType,
    financialData = {}
  } = stock;

  // Format price change with arrow and color
  const getPriceChangeClass = (change) => {
    if (!change) return '';
    return change > 0 ? 'stock-price-up' : 'stock-price-down';
  };
  
  const renderPriceChange = (change) => {
    if (!change) return '';
    const arrow = change > 0 ? '▲' : '▼';
    return (
      <span className={getPriceChangeClass(change)}>
        {arrow} {Math.abs(change).toFixed(2)}%
      </span>
    );
  };

  return (
    <div className="stock-card">
      <div className="stock-info">
        <h3>{symbol}</h3>
        <div className="stock-name">{name}</div>
        <div className="stock-meta">
          <span>{exchange}</span>
          <span>{assetType}</span>
        </div>
      </div>
      
      <div className="stock-price">
        {financialData.price ? (
          <>
            <div className="current-price">
              {financialData.currency || '$'}{' '}
              {financialData.price?.toFixed(2)}
            </div>
            <div className="price-change">
              {renderPriceChange(financialData.priceChangeDay)}
            </div>
          </>
        ) : (
          <div className="no-price">No price data</div>
        )}
      </div>
      
      {financialData && Object.keys(financialData).length > 0 && (
        <div className="stock-metrics">
          <div className="metric">
            <span className="metric-name">P/E:</span>
            <span className="metric-value">
              {formatFinancialData(financialData.priceToEarnings, 'decimal')}
            </span>
          </div>
          
          <div className="metric">
            <span className="metric-name">EPS:</span>
            <span className="metric-value">
              {formatFinancialData(financialData.earningsPerShare, 'currency')}
            </span>
          </div>
          
          <div className="metric">
            <span className="metric-name">Dividend:</span>
            <span className="metric-value">
              {formatFinancialData(financialData.dividendYield, 'percentage')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

StockItem.propTypes = {
  stock: PropTypes.object.isRequired
};

export default StockItem;