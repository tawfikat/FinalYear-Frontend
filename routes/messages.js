// routes/messages.js
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  sendMessage,
  getInboxMessages,
  getSentMessages,
  markMessageRead  // This was incorrectly named markNotificationRead
} = require('../controllers/messagesController');

const router = express.Router();

router.post('/', authenticateToken, sendMessage);
router.get('/inbox', authenticateToken, getInboxMessages);
router.get('/sent', authenticateToken, getSentMessages);
router.put('/:id/read', authenticateToken, markMessageRead);  // Fixed: using markMessageRead

module.exports = router;