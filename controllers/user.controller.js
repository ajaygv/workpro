import pool from '../config/db.js';

export const getAllUsers = async (req, res) => {
  try {
    const [results] = await pool.query('SELECT id, name, email, role FROM users');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to retrieve users' });
  }
};
