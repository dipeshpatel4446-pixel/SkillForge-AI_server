const express = require('express');
const router = express.Router();
const { getTrending, getMarketIntel } = require('../controllers/trendingController');

router.get('/', getTrending);
router.get('/market', getMarketIntel);

module.exports = router;