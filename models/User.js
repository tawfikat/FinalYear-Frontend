// Fixed models/User.js - Support both username and email login
const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { username, email, password, full_name, phone, address, role } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = `
      INSERT INTO users (username, email, password, full_name, phone, address, role)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, username, email, full_name, phone, address, role, created_at
    `;
    
    const result = await pool.query(query, [
      username, email, hashedPassword, full_name, phone, address, role
    ]);
    
    return result.rows[0];
  }

  // FIXED: Support login with both username and email
  static async findByUsername(usernameOrEmail) {
    const query = `
      SELECT * FROM users 
      WHERE username = $1 OR email = $1
    `;
    const result = await pool.query(query, [usernameOrEmail]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = `
      SELECT id, username, email, full_name, phone, address, role, created_at
      FROM users WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async updateProfile(id, userData) {
    const { full_name, phone, address } = userData;
    const query = `
      UPDATE users 
      SET full_name = $1, phone = $2, address = $3, updated_at = CURRENT_TIMESTAMP
      WHERE id = $4
      RETURNING id, username, email, full_name, phone, address, role
    `;
    
    const result = await pool.query(query, [full_name, phone, address, id]);
    return result.rows[0];
  }

  static async validatePassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;