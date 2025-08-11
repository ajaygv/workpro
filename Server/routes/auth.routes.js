import express from 'express';
import { registerUser, loginUser } from '../controllers/auth.controllers.js';
import { protect } from '../middleware/authMiddleware.js';
import { db } from '../config/db.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// me route matches frontend expectation
router.get('/me', protect, (req, res) => {
  db.query('SELECT id, name, email, role FROM users WHERE id = ?', [req.user.id], (err, results) => {
    if (err) { console.error(err); return res.status(500).json({ message: 'DB error' }); }
    if (!results.length) return res.status(404).json({ message: 'User not found' });
    res.json(results[0]);
  });
});

export default router;
