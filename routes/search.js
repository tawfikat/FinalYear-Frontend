const express = require('express');
const { searchItems } = require('../controllers/searchController');

const router = express.Router();

router.get('/advanced', searchItems);

module.exports = router; 
