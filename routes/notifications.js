// routes/notifications.js
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead
} = require('../controllers/notificationsController');

const router = express.Router();

router.get('/', authenticateToken, getNotifications);
router.put('/:id/read', authenticateToken, markNotificationRead);
router.put('/mark-all-read', authenticateToken, markAllNotificationsRead);

module.exports = router; 
