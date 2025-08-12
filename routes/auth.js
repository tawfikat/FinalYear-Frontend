const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  register,
  login,
  getCurrentUser,
  logout
} = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticateToken, getCurrentUser);
router.post('/logout', authenticateToken, logout);

module.exports = router;