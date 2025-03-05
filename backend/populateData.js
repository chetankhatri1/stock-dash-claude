const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const User = require('./models/User');
const Stock = require('./models/Stock');
const Watchlist = require('./models/Watchlist');

// Sample stock data
const sampleStocks = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    exchange: 'NASDAQ',
    assetType: 'STOCK',
    financialData: {
      marketCap: 2450000000000,
      price: 187.82,
      currency: '$',
      lastUpdated: new Date(),
      grossMargin: 0.45,
      operatingMargin: 0.31,
      netProfitMargin: 0.25,
      returnOnAssets: 0.21,
      returnOnEquity: 0.175,
      currentRatio: 1.1,
      quickRatio: 0.9,
      cashRatio: 0.4,
      debtToEquityRatio: 1.2,
      interestCoverageRatio: 25.6,
      priceToEarnings: 32.4,
      priceToBook: 37.5,
      priceToSales: 8.25,
      enterpriseValueToEBITDA: 22.5,
      pegRatio: 2.1,
      earningsPerShare: 5.89,
      dividendYield: 0.0053,
      beta: 1.23,
      revenueGrowthYOY: 0.07,
      earningsGrowthYOY: 0.09,
      freeCashFlowGrowthYOY: 0.08,
      revenue: 383801000000,
      netIncome: 96995000000,
      priceChangeDay: 0.0125,
      priceChangeWeek: 0.0345,
      priceChangeMonth: -0.0236,
      priceChangeQuarter: 0.0789,
      priceChangeYear: 0.2156
    },
    historicalPrices: [
      {
        date: new Date(Date.now() - 30 * 86400000),
        open: 185.23,
        high: 186.32,
        low: 184.78,
        close: 186.01,
        volume: 57823400
      },
      {
        date: new Date(Date.now() - 29 * 86400000),
        open: 186.01,
        high: 187.45,
        low: 185.89,
        close: 187.12,
        volume: 62145300
      },
      {
        date: new Date(Date.now() - 28 * 86400000),
        open: 187.12,
        high: 188.67,
        low: 186.55,
        close: 187.89,
        volume: 68032100
      }
    ]
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    exchange: 'NASDAQ',
    assetType: 'STOCK',
    financialData: {
      marketCap: 2800000000000,
      price: 415.32,
      currency: '$',
      lastUpdated: new Date(),
      grossMargin: 0.68,
      operatingMargin: 0.42,
      netProfitMargin: 0.35,
      returnOnAssets: 0.18,
      returnOnEquity: 0.43,
      currentRatio: 1.5,
      quickRatio: 1.4,
      cashRatio: 1.0,
      debtToEquityRatio: 0.46,
      interestCoverageRatio: 22.0,
      priceToEarnings: 35.7,
      priceToBook: 15.3,
      priceToSales: 12.8,
      enterpriseValueToEBITDA: 25.1,
      pegRatio: 2.3,
      earningsPerShare: 11.58,
      dividendYield: 0.0072,
      beta: 0.95,
      revenueGrowthYOY: 0.17,
      earningsGrowthYOY: 0.19,
      freeCashFlowGrowthYOY: 0.14,
      revenue: 211915000000,
      netIncome: 72361000000,
      priceChangeDay: -0.0056,
      priceChangeWeek: 0.0234,
      priceChangeMonth: 0.0745,
      priceChangeQuarter: 0.112,
      priceChangeYear: 0.376
    },
    historicalPrices: [
      {
        date: new Date(Date.now() - 30 * 86400000),
        open: 402.55,
        high: 405.22,
        low: 401.28,
        close: 404.12,
        volume: 25634700
      },
      {
        date: new Date(Date.now() - 29 * 86400000),
        open: 404.12,
        high: 406.78,
        low: 403.45,
        close: 405.89,
        volume: 27156300
      },
      {
        date: new Date(Date.now() - 28 * 86400000),
        open: 405.89,
        high: 408.45,
        low: 404.12,
        close: 407.67,
        volume: 28923100
      }
    ]
  },
  {
    symbol: 'GOOG',
    name: 'Alphabet Inc.',
    exchange: 'NASDAQ',
    assetType: 'STOCK',
    financialData: {
      marketCap: 1950000000000,
      price: 170.58,
      currency: '$',
      lastUpdated: new Date(),
      grossMargin: 0.56,
      operatingMargin: 0.29,
      netProfitMargin: 0.25,
      returnOnAssets: 0.17,
      returnOnEquity: 0.28,
      currentRatio: 2.5,
      quickRatio: 2.4,
      cashRatio: 1.8,
      debtToEquityRatio: 0.06,
      interestCoverageRatio: 67.0,
      priceToEarnings: 28.5,
      priceToBook: 6.8,
      priceToSales: 6.9,
      enterpriseValueToEBITDA: 16.7,
      pegRatio: 1.8,
      earningsPerShare: 5.99,
      dividendYield: 0.005,
      beta: 1.05,
      revenueGrowthYOY: 0.13,
      earningsGrowthYOY: 0.21,
      freeCashFlowGrowthYOY: 0.18,
      revenue: 307393000000,
      netIncome: 73795000000,
      priceChangeDay: 0.0089,
      priceChangeWeek: 0.0245,
      priceChangeMonth: 0.0523,
      priceChangeQuarter: 0.0876,
      priceChangeYear: 0.2567
    },
    historicalPrices: [
      {
        date: new Date(Date.now() - 30 * 86400000),
        open: 166.23,
        high: 168.45,
        low: 165.78,
        close: 167.92,
        volume: 21456300
      },
      {
        date: new Date(Date.now() - 29 * 86400000),
        open: 167.92,
        high: 169.34,
        low: 167.05,
        close: 168.78,
        volume: 23478500
      },
      {
        date: new Date(Date.now() - 28 * 86400000),
        open: 168.78,
        high: 170.23,
        low: 168.01,
        close: 169.45,
        volume: 25167800
      }
    ]
  },
  {
    symbol: 'SPY',
    name: 'SPDR S&P 500 ETF Trust',
    exchange: 'NYSEARCA',
    assetType: 'ETF',
    financialData: {
      marketCap: 415000000000,
      price: 508.76,
      currency: '$',
      lastUpdated: new Date(),
      dividendYield: 0.0132,
      beta: 1.0,
      priceChangeDay: 0.0045,
      priceChangeWeek: 0.0189,
      priceChangeMonth: 0.0267,
      priceChangeQuarter: 0.0578,
      priceChangeYear: 0.1978
    },
    historicalPrices: [
      {
        date: new Date(Date.now() - 30 * 86400000),
        open: 502.34,
        high: 504.56,
        low: 501.23,
        close: 503.45,
        volume: 83456700
      },
      {
        date: new Date(Date.now() - 29 * 86400000),
        open: 503.45,
        high: 505.78,
        low: 502.89,
        close: 504.67,
        volume: 79234500
      },
      {
        date: new Date(Date.now() - 28 * 86400000),
        open: 504.67,
        high: 507.23,
        low: 504.01,
        close: 506.34,
        volume: 81569200
      }
    ],
    etfSpecificData: {
      expenseRatio: 0.0095,
      nav: 508.65,
      aum: 415000000000,
      sector: 'Blend',
      category: 'Large Blend',
      holdings: [
        {
          symbol: 'AAPL',
          name: 'Apple Inc.',
          weight: 0.074
        },
        {
          symbol: 'MSFT',
          name: 'Microsoft Corporation',
          weight: 0.068
        },
        {
          symbol: 'AMZN',
          name: 'Amazon.com Inc.',
          weight: 0.035
        },
        {
          symbol: 'NVDA',
          name: 'NVIDIA Corporation',
          weight: 0.033
        },
        {
          symbol: 'GOOG',
          name: 'Alphabet Inc. Class C',
          weight: 0.022
        }
      ]
    }
  },
  {
    symbol: 'QQQ',
    name: 'Invesco QQQ Trust',
    exchange: 'NASDAQ',
    assetType: 'ETF',
    financialData: {
      marketCap: 231000000000,
      price: 437.28,
      currency: '$',
      lastUpdated: new Date(),
      dividendYield: 0.0053,
      beta: 1.15,
      priceChangeDay: 0.0078,
      priceChangeWeek: 0.0234,
      priceChangeMonth: 0.0456,
      priceChangeQuarter: 0.0934,
      priceChangeYear: 0.3267
    },
    historicalPrices: [
      {
        date: new Date(Date.now() - 30 * 86400000),
        open: 428.45,
        high: 430.67,
        low: 427.89,
        close: 429.78,
        volume: 45678900
      },
      {
        date: new Date(Date.now() - 29 * 86400000),
        open: 429.78,
        high: 432.45,
        low: 428.97,
        close: 431.23,
        volume: 42345600
      },
      {
        date: new Date(Date.now() - 28 * 86400000),
        open: 431.23,
        high: 434.56,
        low: 430.45,
        close: 433.67,
        volume: 46789200
      }
    ],
    etfSpecificData: {
      expenseRatio: 0.0020,
      nav: 437.15,
      aum: 231000000000,
      sector: 'Technology',
      category: 'Large Growth',
      holdings: [
        {
          symbol: 'AAPL',
          name: 'Apple Inc.',
          weight: 0.105
        },
        {
          symbol: 'MSFT',
          name: 'Microsoft Corporation',
          weight: 0.095
        },
        {
          symbol: 'AMZN',
          name: 'Amazon.com Inc.',
          weight: 0.058
        },
        {
          symbol: 'NVDA',
          name: 'NVIDIA Corporation',
          weight: 0.048
        },
        {
          symbol: 'META',
          name: 'Meta Platforms Inc.',
          weight: 0.043
        }
      ]
    }
  }
];

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Function to populate database
async function populateDatabase() {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Stock.deleteMany({});
    await Watchlist.deleteMany({});

    console.log('Cleared existing data');

    // Create default user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    const user = new User({
      username: 'demo',
      password: hashedPassword
    });
    
    await user.save();
    console.log('Created demo user (username: demo, password: password123)');

    // Add stocks
    const stockPromises = sampleStocks.map(stockData => new Stock(stockData).save());
    const savedStocks = await Promise.all(stockPromises);
    console.log(`Added ${savedStocks.length} stocks to database`);

    // Create sample watchlists
    const techWatchlist = new Watchlist({
      user: user._id,
      name: 'Tech Stocks',
      description: 'Major technology companies',
      securities: [
        {
          stock: savedStocks.find(s => s.symbol === 'AAPL')._id,
          addedAt: new Date(),
          notes: 'Strong balance sheet and consistent growth'
        },
        {
          stock: savedStocks.find(s => s.symbol === 'MSFT')._id,
          addedAt: new Date(),
          notes: 'Excellent cloud growth with Azure'
        },
        {
          stock: savedStocks.find(s => s.symbol === 'GOOG')._id,
          addedAt: new Date(),
          notes: 'Dominance in search and online advertising'
        }
      ]
    });

    const etfWatchlist = new Watchlist({
      user: user._id,
      name: 'ETF Tracker',
      description: 'ETFs for broad market exposure',
      securities: [
        {
          stock: savedStocks.find(s => s.symbol === 'SPY')._id,
          addedAt: new Date(),
          notes: 'S&P 500 tracker for broad market exposure'
        },
        {
          stock: savedStocks.find(s => s.symbol === 'QQQ')._id,
          addedAt: new Date(),
          notes: 'Tech-heavy NASDAQ 100 tracker'
        }
      ]
    });

    await techWatchlist.save();
    await etfWatchlist.save();
    console.log('Created sample watchlists');

    console.log('Database successfully populated!');
    
    // Disconnect from the database
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
    
  } catch (err) {
    console.error('Error populating database:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the population script
populateDatabase();