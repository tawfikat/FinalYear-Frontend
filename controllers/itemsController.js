const Item = require('../models/Item');

const createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body, req.user.id);
    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      item
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create item'
    });
  }
};

const getItems = async (req, res) => {
  try {
    const items = await Item.findAll(req.query);
    res.json({
      success: true,
      items
    });
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch items'
    });
  }
};

const getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.json({
      success: true,
      item
    });
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch item'
    });
  }
};

const getMyItems = async (req, res) => {
  try {
    const items = await Item.findByUserId(req.user.id, req.query);
    res.json({
      success: true,
      items
    });
  } catch (error) {
    console.error('Get my items error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch your items'
    });
  }
};

const updateItem = async (req, res) => {
  try {
    const item = await Item.update(req.params.id, req.body, req.user.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found or unauthorized'
      });
    }

    res.json({
      success: true,
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update item'
    });
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.delete(req.params.id, req.user.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found or unauthorized'
      });
    }

    res.json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete item'
    });
  }
};

module.exports = {
  createItem,
  getItems,
  getItem,
  getMyItems,
  updateItem,
  deleteItem
}; 
