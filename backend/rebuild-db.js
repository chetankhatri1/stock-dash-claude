const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Define a simple user schema (not using the User model to avoid any pre-save hooks)
const SimpleUserSchema = new mongoose.Schema({
  username: String,
  password: String,
  createdAt: Date
});

const SimpleUser = mongoose.model('User', SimpleUserSchema);

// Schema for stocks
const StockSchema = mongoose.Schema({
  symbol: String,
  name: String,
  exchange: String,
  assetType: String,
  financialData: Object,
  historicalPrices: Array,
  etfSpecificData: Object
});

const Stock = mongoose.model('Stock', StockSchema);

// Schema for watchlists
const WatchlistSchema = mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  name: String,
  description: String,
  securities: Array,
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

const Watchlist = mongoose.model('Watchlist', WatchlistSchema);

async function rebuildDatabase() {
  try {
    // Clear existing data
    await SimpleUser.deleteMany({});
    await Stock.deleteMany({});
    await Watchlist.deleteMany({});
    console.log('Cleared existing data');

    // Create a simple demo user directly (no pre-save hooks)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    const user = new SimpleUser({
      username: 'demo',
      password: hashedPassword,
      createdAt: new Date()
    });
    
    await user.save();
    console.log('Created demo user (username: demo, password: password123)');
    
    // Verify password manually
    const isMatch = await bcrypt.compare('password123', user.password);
    console.log('Password verification:', isMatch ? 'SUCCESS' : 'FAILED');

    // Create some sample stocks
    const apple = new Stock({
      symbol: 'AAPL',
      name: 'Apple Inc.',
      exchange: 'NASDAQ',
      assetType: 'STOCK',
      financialData: {
        price: 187.82,
        marketCap: 2450000000000,
        priceToEarnings: 32.4
      }
    });

    const microsoft = new Stock({
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      exchange: 'NASDAQ',
      assetType: 'STOCK',
      financialData: {
        price: 415.32,
        marketCap: 2800000000000,
        priceToEarnings: 35.7
      }
    });

    await apple.save();
    await microsoft.save();
    console.log('Added sample stocks');

    // Create a sample watchlist
    const techWatchlist = new Watchlist({
      user: user._id,
      name: 'Tech Stocks',
      description: 'Major technology companies',
      securities: [
        {
          stock: apple._id,
          addedAt: new Date(),
          notes: 'Strong balance sheet'
        },
        {
          stock: microsoft._id,
          addedAt: new Date(),
          notes: 'Cloud growth'
        }
      ]
    });

    await techWatchlist.save();
    console.log('Created sample watchlist');

    console.log('Database successfully rebuilt!');
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (err) {
    console.error('Error rebuilding database:', err);
    await mongoose.disconnect();
  }
}

rebuildDatabase();