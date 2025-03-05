const express = require('express');
const router = express.Router();
const watchlistController = require('../controllers/watchlistController');
const auth = require('../middleware/auth');

// @route   GET api/watchlist
// @desc    Get all user's watchlists
// @access  Private
router.get('/', auth, watchlistController.getWatchlists);

// @route   GET api/watchlist/:id
// @desc    Get watchlist by ID
// @access  Private
router.get('/:id', auth, watchlistController.getWatchlistById);

// @route   POST api/watchlist
// @desc    Create a new watchlist
// @access  Private
router.post('/', auth, watchlistController.createWatchlist);

// @route   PUT api/watchlist/:id
// @desc    Update a watchlist
// @access  Private
router.put('/:id', auth, watchlistController.updateWatchlist);

// @route   DELETE api/watchlist/:id
// @desc    Delete a watchlist
// @access  Private
router.delete('/:id', auth, watchlistController.deleteWatchlist);

// @route   POST api/watchlist/:id/stocks
// @desc    Add stock to watchlist
// @access  Private
router.post('/:id/stocks', auth, watchlistController.addStockToWatchlist);

// @route   DELETE api/watchlist/:watchlistId/stocks/:securityId
// @desc    Remove stock from watchlist
// @access  Private
router.delete('/:watchlistId/stocks/:securityId', auth, watchlistController.removeStockFromWatchlist);

// @route   PUT api/watchlist/:watchlistId/stocks/:securityId
// @desc    Update stock notes in watchlist
// @access  Private
router.put('/:watchlistId/stocks/:securityId', auth, watchlistController.updateStockNotes);

module.exports = router;