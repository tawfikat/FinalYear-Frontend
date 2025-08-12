 

const pool = require('../config/database');

class Item {
  static async create(itemData, userId) {
    const {
      title, description, type, location, category, color, brand,
      size, reward, contact_info, date
    } = itemData;

    const query = `
      INSERT INTO items (
        title, description, type, location, category, color, brand,
        size, reward, contact_info, date, user_id
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `;

    const result = await pool.query(query, [
      title, description, type, location, category, color, brand,
      size, reward, contact_info, date, userId
    ]);

    return result.rows[0];
  }

  static async findAll(filters = {}) {
    let query = `
      SELECT i.*, u.full_name, u.username
      FROM items i
      JOIN users u ON i.user_id = u.id
      WHERE 1=1
    `;
    const params = [];
    let paramCount = 1;

    if (filters.type) {
      query += ` AND i.type = $${paramCount}`;
      params.push(filters.type);
      paramCount++;
    }

    if (filters.category) {
      query += ` AND i.category = $${paramCount}`;
      params.push(filters.category);
      paramCount++;
    }

    query += ' ORDER BY i.created_at DESC';

    const result = await pool.query(query, params);
    return result.rows;
  }

  static async findById(id) {
    const query = `
      SELECT i.*, u.full_name, u.username
      FROM items i
      JOIN users u ON i.user_id = u.id
      WHERE i.id = $1
    `;

    const result = await pool.query(query, [id]);
    
    if (result.rows[0]) {
      // Increment view count
      await pool.query('UPDATE items SET views_count = views_count + 1 WHERE id = $1', [id]);
      result.rows[0].views_count += 1;
    }

    return result.rows[0];
  }

  static async findByUserId(userId, filters = {}) {
    let query = `
      SELECT i.*, u.full_name, u.username
      FROM items i
      JOIN users u ON i.user_id = u.id
      WHERE i.user_id = $1
    `;
    const params = [userId];
    let paramCount = 2;

    if (filters.type) {
      query += ` AND i.type = $${paramCount}`;
      params.push(filters.type);
      paramCount++;
    }

    query += ' ORDER BY i.created_at DESC';

    const result = await pool.query(query, params);
    return result.rows;
  }

  static async update(id, itemData, userId) {
    const {
      title, description, location, category, color, brand,
      size, reward, contact_info
    } = itemData;

    const query = `
      UPDATE items 
      SET title = $1, description = $2, location = $3, category = $4,
          color = $5, brand = $6, size = $7, reward = $8, contact_info = $9,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $10 AND user_id = $11
      RETURNING *
    `;

    const result = await pool.query(query, [
      title, description, location, category, color, brand,
      size, reward, contact_info, id, userId
    ]);

    return result.rows[0];
  }

  static async delete(id, userId) {
    const query = 'DELETE FROM items WHERE id = $1 AND user_id = $2 RETURNING *';
    const result = await pool.query(query, [id, userId]);
    return result.rows[0];
  }

  static async search(searchQuery) {
    const query = `
      SELECT i.*, u.full_name, u.username
      FROM items i
      JOIN users u ON i.user_id = u.id
      WHERE 
        i.title ILIKE $1 OR 
        i.description ILIKE $1 OR 
        i.location ILIKE $1 OR 
        i.category ILIKE $1 OR 
        i.color ILIKE $1 OR 
        i.brand ILIKE $1
      ORDER BY i.created_at DESC
    `;

    const searchTerm = `%${searchQuery}%`;
    const result = await pool.query(query, [searchTerm]);
    return result.rows;
  }
}

module.exports = Item;