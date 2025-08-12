const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  createItem,
  getItems,
  getItem,
  getMyItems,
  updateItem,
  deleteItem
} = require('../controllers/itemsController');

const router = express.Router();

router.post('/', authenticateToken, createItem);
router.get('/', getItems);
router.get('/user/my-items', authenticateToken, getMyItems);
router.get('/:id', getItem);
router.put('/:id', authenticateToken, updateItem);
router.delete('/:id', authenticateToken, deleteItem);

module.exports = router;