import { db } from '../config/db.js';

export const getAllUsers = (req, res) => {
  db.query('SELECT id, name, email, role, created_at FROM users', (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(results);
  });
};

export const getUserById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (results.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(results[0]);
  });
};

export const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, role } = req.body;
  db.query('UPDATE users SET name = ?, role = ? WHERE id = ?', [name, role, id], (err) => {
    if (err) return res.status(500).json({ message: 'Update failed' });
    res.json({ message: 'User updated' });
  });
};

export const deleteUser = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Delete failed' });
    res.json({ message: 'User deleted' });
  });
};
