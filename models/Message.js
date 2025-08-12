
const pool = require('../config/database');

class Message {
  static async create(messageData) {
    const { sender_id, receiver_id, subject, message, item_id } = messageData;

    const query = `
      INSERT INTO messages (sender_id, receiver_id, subject, message, item_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const result = await pool.query(query, [
      sender_id, receiver_id, subject, message, item_id
    ]);

    return result.rows[0];
  }

  static async findInboxMessages(userId) {
    const query = `
      SELECT m.*, 
             s.full_name as sender_name,
             i.title as item_title
      FROM messages m
      JOIN users s ON m.sender_id = s.id
      LEFT JOIN items i ON m.item_id = i.id
      WHERE m.receiver_id = $1
      ORDER BY m.created_at DESC
    `;

    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async findSentMessages(userId) {
    const query = `
      SELECT m.*, 
             r.full_name as receiver_name,
             i.title as item_title
      FROM messages m
      JOIN users r ON m.receiver_id = r.id
      LEFT JOIN items i ON m.item_id = i.id
      WHERE m.sender_id = $1
      ORDER BY m.created_at DESC
    `;

    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async markAsRead(id, userId) {
    const query = `
      UPDATE messages 
      SET is_read = true 
      WHERE id = $1 AND receiver_id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [id, userId]);
    return result.rows[0];
  }
}

module.exports = Message; 
