const pool = require('../config/database');

class Category {
  static async getAll() {
    const query = 'SELECT * FROM categories ORDER BY name';
    const result = await pool.query(query);
    return result.rows;
  }

  static getPredefinedCategories() {
    return [
      'Electronics',
      'Clothing',
      'Accessories',
      'Documents',
      'Keys',
      'Bags',
      'Jewelry',
      'Books',
      'Sports Equipment',
      'Other'
    ];
  }
}

module.exports = Category; 
