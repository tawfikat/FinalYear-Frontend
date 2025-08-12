// routes/users.js
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  updateProfile,
  getUserStats
} = require('../controllers/usersController');

const router = express.Router();

router.put('/profile', authenticateToken, updateProfile);
router.get('/stats', authenticateToken, getUserStats);

module.exports = router;