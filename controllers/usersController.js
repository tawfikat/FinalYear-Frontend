// controllers/usersController.js
const User = require('../models/User');
const pool = require('../config/database');

const updateProfile = async (req, res) => {
  try {
    const user = await User.updateProfile(req.user.id, req.body);
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
};

const getUserStats = async (req, res) => {
  try {
    const statsQuery = `
      SELECT 
        COUNT(CASE WHEN type = 'lost' AND is_matched = false THEN 1 END) as active_lost_items,
        COUNT(CASE WHEN type = 'found' AND is_matched = false THEN 1 END) as active_found_items,
        COUNT(CASE WHEN is_matched = true THEN 1 END) as matched_items,
        COUNT(*) as total_items
      FROM items 
      WHERE user_id = $1
    `;

    const result = await pool.query(statsQuery, [req.user.id]);
    const stats = {
      items: result.rows[0]
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user stats'
    });
  }
};

module.exports = {
  updateProfile,
  getUserStats
};
