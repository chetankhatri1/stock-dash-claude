const mongoose = require('mongoose');

const StockSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  exchange: {
    type: String,
    required: true,
    trim: true
  },
  assetType: {
    type: String,
    enum: ['STOCK', 'ETF'],
    required: true
  },
  financialData: {
    // General Data
    marketCap: { type: Number },
    price: { type: Number },
    currency: { type: String },
    lastUpdated: { type: Date, default: Date.now },
    
    // Profitability Ratios
    grossMargin: { type: Number },
    operatingMargin: { type: Number },
    netProfitMargin: { type: Number },
    returnOnAssets: { type: Number },
    returnOnEquity: { type: Number },
    
    // Liquidity Ratios
    currentRatio: { type: Number },
    quickRatio: { type: Number },
    cashRatio: { type: Number },
    
    // Solvency Ratios
    debtToEquityRatio: { type: Number },
    interestCoverageRatio: { type: Number },
    
    // Valuation Ratios
    priceToEarnings: { type: Number },
    priceToBook: { type: Number },
    priceToSales: { type: Number },
    enterpriseValueToEBITDA: { type: Number },
    pegRatio: { type: Number },
    
    // Efficiency Ratios
    assetTurnoverRatio: { type: Number },
    inventoryTurnoverRatio: { type: Number },
    daysInventoryOutstanding: { type: Number },
    receivablesTurnoverRatio: { type: Number },
    daysReceivablesOutstanding: { type: Number },
    
    // Market Performance Metrics
    earningsPerShare: { type: Number },
    dividendYield: { type: Number },
    dividendPerShare: { type: Number },
    payoutRatio: { type: Number },
    beta: { type: Number },
    
    // Growth Metrics
    revenueGrowthYOY: { type: Number },
    earningsGrowthYOY: { type: Number },
    freeCashFlowGrowthYOY: { type: Number },
    
    // Cash Flow Metrics
    freeCashFlow: { type: Number },
    freeCashFlowPerShare: { type: Number },
    operatingCashFlow: { type: Number },
    
    // Momentum Metrics
    priceChangeDay: { type: Number },
    priceChangeWeek: { type: Number },
    priceChangeMonth: { type: Number },
    priceChangeQuarter: { type: Number },
    priceChangeYear: { type: Number },
    
    // Additional Fundamental Data
    revenue: { type: Number },
    netIncome: { type: Number },
    totalAssets: { type: Number },
    totalLiabilities: { type: Number },
    shareholdersEquity: { type: Number },
    longTermDebt: { type: Number },
    shortTermDebt: { type: Number },
  },
  
  // Historical price data 
  historicalPrices: [{
    date: { type: Date },
    open: { type: Number },
    high: { type: Number },
    low: { type: Number },
    close: { type: Number },
    volume: { type: Number }
  }],
  
  // For ETFs
  etfSpecificData: {
    expenseRatio: { type: Number },
    nav: { type: Number }, // Net Asset Value
    aum: { type: Number }, // Assets Under Management
    sector: { type: String },
    category: { type: String },
    holdings: [{ 
      symbol: { type: String },
      name: { type: String },
      weight: { type: Number } 
    }]
  }
});

module.exports = mongoose.model('Stock', StockSchema);