const Watchlist = require('../models/Watchlist');
const Stock = require('../models/Stock');

// Get all watchlists for a user
exports.getWatchlists = async (req, res) => {
  try {
    const watchlists = await Watchlist.find({ user: req.user.id });
    res.json(watchlists);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Get a single watchlist by ID
exports.getWatchlistById = async (req, res) => {
  try {
    const watchlist = await Watchlist.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate('securities.stock');
    
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    res.json(watchlist);
  } catch (err) {
    console.error(err.message);
    
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    res.status(500).send('Server error');
  }
};

// Create a new watchlist
exports.createWatchlist = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    const newWatchlist = new Watchlist({
      user: req.user.id,
      name,
      description,
      securities: []
    });
    
    const watchlist = await newWatchlist.save();
    res.status(201).json(watchlist);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Update a watchlist
exports.updateWatchlist = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    // Find the watchlist and check if it belongs to the user
    let watchlist = await Watchlist.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    // Update fields
    if (name) watchlist.name = name;
    if (description) watchlist.description = description;
    watchlist.lastUpdated = Date.now();
    
    await watchlist.save();
    res.json(watchlist);
  } catch (err) {
    console.error(err.message);
    
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    res.status(500).send('Server error');
  }
};

// Delete a watchlist
exports.deleteWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    await watchlist.remove();
    res.json({ message: 'Watchlist removed' });
  } catch (err) {
    console.error(err.message);
    
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    res.status(500).send('Server error');
  }
};

// Add a stock to a watchlist
exports.addStockToWatchlist = async (req, res) => {
  try {
    const { stockId, notes } = req.body;
    
    // Find the watchlist
    const watchlist = await Watchlist.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    // Check if stock exists
    const stock = await Stock.findById(stockId);
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }
    
    // Check if stock is already in the watchlist
    const stockIndex = watchlist.securities.findIndex(
      (item) => item.stock.toString() === stockId
    );
    
    if (stockIndex !== -1) {
      return res.status(400).json({ message: 'Stock already in watchlist' });
    }
    
    // Add stock to watchlist
    watchlist.securities.push({
      stock: stockId,
      addedAt: Date.now(),
      notes: notes || ''
    });
    
    watchlist.lastUpdated = Date.now();
    await watchlist.save();
    
    // Populate the stock data before returning
    const updatedWatchlist = await Watchlist.findById(watchlist._id).populate('securities.stock');
    res.json(updatedWatchlist);
  } catch (err) {
    console.error(err.message);
    
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Invalid ID' });
    }
    
    res.status(500).send('Server error');
  }
};

// Remove a stock from a watchlist
exports.removeStockFromWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.findOne({
      _id: req.params.watchlistId,
      user: req.user.id
    });
    
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    // Check if stock is in the watchlist
    const removeIndex = watchlist.securities.findIndex(
      (item) => item._id.toString() === req.params.securityId
    );
    
    if (removeIndex === -1) {
      return res.status(404).json({ message: 'Stock not found in watchlist' });
    }
    
    // Remove stock from watchlist
    watchlist.securities.splice(removeIndex, 1);
    watchlist.lastUpdated = Date.now();
    
    await watchlist.save();
    res.json(watchlist);
  } catch (err) {
    console.error(err.message);
    
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Invalid ID' });
    }
    
    res.status(500).send('Server error');
  }
};

// Update stock notes in a watchlist
exports.updateStockNotes = async (req, res) => {
  try {
    const { notes } = req.body;
    
    const watchlist = await Watchlist.findOne({
      _id: req.params.watchlistId,
      user: req.user.id
    });
    
    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist not found' });
    }
    
    // Find the stock in the watchlist
    const stockIndex = watchlist.securities.findIndex(
      (item) => item._id.toString() === req.params.securityId
    );
    
    if (stockIndex === -1) {
      return res.status(404).json({ message: 'Stock not found in watchlist' });
    }
    
    // Update the notes
    watchlist.securities[stockIndex].notes = notes;
    watchlist.lastUpdated = Date.now();
    
    await watchlist.save();
    res.json(watchlist);
  } catch (err) {
    console.error(err.message);
    
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Invalid ID' });
    }
    
    res.status(500).send('Server error');
  }
};