// routes/auth.routes.js
import express from 'express';
import bcrypt from 'bcryptjs';
import db from '../config/db.js';
import { generateToken } from '../config/jwt.js';

const router = express.Router();

// 🟢 REGISTER Route
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Check if user already exists
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) return res.status(500).json({ error: 'Server error' });
      if (results.length > 0) return res.status(400).json({ message: 'User already exists' });

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert new user
      db.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, role],
        (err, result) => {
          if (err) return res.status(500).json({ error: 'Error creating user' });

          const user = { id: result.insertId, name, email, role };
          const token = generateToken(user);
          res.status(201).json({ token, user });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 🟢 LOGIN Route (you already had this)
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Server error' });
    if (results.length === 0) return res.status(401).json({ message: 'User not found' });

    const user = results[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Invalid password' });

    const token = generateToken(user);
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  });
});

export default router;
