const axios = require('axios');
const Stock = require('../models/Stock');

// Get all stocks
exports.getAllStocks = async (req, res) => {
  try {
    const stocks = await Stock.find();
    res.json(stocks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Get a single stock by symbol
exports.getStockBySymbol = async (req, res) => {
  try {
    const stock = await Stock.findOne({ symbol: req.params.symbol.toUpperCase() });
    
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }
    
    res.json(stock);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Search stocks
exports.searchStocks = async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }
    
    const stocks = await Stock.find({
      $or: [
        { symbol: { $regex: query, $options: 'i' } },
        { name: { $regex: query, $options: 'i' } }
      ]
    }).limit(10);
    
    res.json(stocks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Fetch stock data from external API and save to database
exports.fetchAndUpdateStock = async (req, res) => {
  try {
    const { symbol } = req.params;
    
    // Placeholder for API call to fetch stock data
    // In a real application, you would use your financial data API here
    // For demonstration purposes, we'll create a placeholder function
    const stockData = await fetchStockDataFromAPI(symbol);
    
    // Check if stock exists
    let stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
    
    if (stock) {
      // Update existing stock
      stock.financialData = {
        ...stock.financialData,
        ...stockData.financialData,
        lastUpdated: Date.now()
      };
      
      // Update historical prices if available
      if (stockData.historicalPrices && stockData.historicalPrices.length > 0) {
        stock.historicalPrices = stockData.historicalPrices;
      }
      
      // Update ETF specific data if applicable
      if (stock.assetType === 'ETF' && stockData.etfSpecificData) {
        stock.etfSpecificData = {
          ...stock.etfSpecificData,
          ...stockData.etfSpecificData
        };
      }
      
      await stock.save();
      res.json(stock);
    } else {
      // Create new stock
      stock = new Stock({
        symbol: symbol.toUpperCase(),
        name: stockData.name,
        exchange: stockData.exchange,
        assetType: stockData.assetType,
        financialData: stockData.financialData,
        historicalPrices: stockData.historicalPrices || [],
        etfSpecificData: stockData.assetType === 'ETF' ? stockData.etfSpecificData : undefined
      });
      
      await stock.save();
      res.status(201).json(stock);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Compare multiple stocks
exports.compareStocks = async (req, res) => {
  try {
    const { symbols, metrics } = req.body;
    
    if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
      return res.status(400).json({ message: 'Stock symbols are required' });
    }
    
    // Convert all symbols to uppercase
    const upperSymbols = symbols.map(symbol => symbol.toUpperCase());
    
    // Find the stocks
    const stocks = await Stock.find({ symbol: { $in: upperSymbols } });
    
    if (stocks.length === 0) {
      return res.status(404).json({ message: 'No stocks found' });
    }
    
    // Filter metrics if specified
    let result = stocks;
    
    if (metrics && Array.isArray(metrics) && metrics.length > 0) {
      result = stocks.map(stock => {
        const filtered = { symbol: stock.symbol, name: stock.name, assetType: stock.assetType };
        
        // Filter financial data
        filtered.financialData = {};
        metrics.forEach(metric => {
          if (stock.financialData && stock.financialData[metric] !== undefined) {
            filtered.financialData[metric] = stock.financialData[metric];
          }
        });
        
        return filtered;
      });
    }
    
    res.json(result);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Helper function to fetch stock data from an external API
// This is a placeholder and should be replaced with actual API integration
async function fetchStockDataFromAPI(symbol) {
  try {
    // In a real application, you would make an API request to get the data
    // For now, we'll return some placeholder data
    const apiKey = process.env.FINANCIAL_API_KEY;
    
    // Mock API call (replace with actual API call)
    // const response = await axios.get(`https://api.financialdata.com/stock/${symbol}?apikey=${apiKey}`);
    // return response.data;
    
    // Placeholder data
    return {
      name: `${symbol} Inc.`,
      exchange: 'NYSE',
      assetType: 'STOCK',
      financialData: {
        marketCap: 100000000,
        price: 150.25,
        currency: 'USD',
        lastUpdated: Date.now(),
        grossMargin: 0.65,
        operatingMargin: 0.28,
        netProfitMargin: 0.22,
        returnOnAssets: 0.15,
        returnOnEquity: 0.25,
        currentRatio: 2.5,
        quickRatio: 1.8,
        cashRatio: 0.9,
        debtToEquityRatio: 0.4,
        interestCoverageRatio: 12.5,
        priceToEarnings: 22.5,
        priceToBook: 3.8,
        priceToSales: 4.2,
        earningsPerShare: 6.78,
        dividendYield: 0.015,
        revenue: 5000000000,
        netIncome: 1100000000
      },
      historicalPrices: [
        {
          date: new Date(Date.now() - 86400000 * 30), // 30 days ago
          open: 145.23,
          high: 148.76,
          low: 144.89,
          close: 147.65,
          volume: 12500000
        },
        {
          date: new Date(Date.now() - 86400000 * 29), // 29 days ago
          open: 147.65,
          high: 149.32,
          low: 146.78,
          close: 148.21,
          volume: 11200000
        },
        // Additional historical prices would be added here
      ]
    };
  } catch (error) {
    console.error('Error fetching stock data:', error);
    throw error;
  }
}