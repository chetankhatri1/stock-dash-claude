const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');
const auth = require('../middleware/auth');

// @route   GET api/stocks
// @desc    Get all stocks
// @access  Private
router.get('/', auth, stockController.getAllStocks);

// @route   GET api/stocks/search
// @desc    Search stocks by symbol or name
// @access  Private
router.get('/search', auth, stockController.searchStocks);

// @route   GET api/stocks/:symbol
// @desc    Get stock by symbol
// @access  Private
router.get('/:symbol', auth, stockController.getStockBySymbol);

// @route   POST api/stocks/compare
// @desc    Compare multiple stocks
// @access  Private
router.post('/compare', auth, stockController.compareStocks);

// @route   POST api/stocks/:symbol/fetch
// @desc    Fetch and update stock data
// @access  Private
router.post('/:symbol/fetch', auth, stockController.fetchAndUpdateStock);

module.exports = router;