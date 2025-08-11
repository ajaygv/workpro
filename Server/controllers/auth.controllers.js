import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../config/db.js';

export const registerUser = (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });

    db.query('SELECT id FROM users WHERE email = ?', [email], (err, results) => {
      if (err) { console.error(err); return res.status(500).json({ message: 'DB error' }); }
      if (results.length > 0) return res.status(409).json({ message: 'Email already exists' });

      const hashed = bcrypt.hashSync(password, 10);
      db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashed, role || 'employee'],
        (err, result) => {
          if (err) { console.error(err); return res.status(500).json({ message: 'Insert failed' }); }
          // return created user id
          res.status(201).json({ id: result.insertId, message: 'User registered' });
        });
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};

export const loginUser = (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing credentials' });

    db.query('SELECT id, name, email, password, role FROM users WHERE email = ?', [email], (err, results) => {
      if (err) { console.error(err); return res.status(500).json({ message: 'DB error' }); }
      if (results.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

      const user = results[0];
      const match = bcrypt.compareSync(password, user.password);
      if (!match) return res.status(401).json({ message: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
      // respond token + user (no password)
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};
