const Category = require('../models/Category');

const getCategories = async (req, res) => {
  try {
    const predefinedCategories = Category.getPredefinedCategories();
    res.json({
      success: true,
      predefined_categories: predefinedCategories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories'
    });
  }
};

module.exports = {
  getCategories
}; 
