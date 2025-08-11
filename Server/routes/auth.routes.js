import express from 'express';
import { registerUser, loginUser } from '../controllers/auth.controllers.js';
import { protect } from '../middleware/authMiddleware.js';
import { db } from '../config/db.js'; // ✅ Import db

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// ✅ Verify logged-in user
router.get('/verify', protect, (req, res) => {
  db.query(
    'SELECT id, name, email, role FROM users WHERE id = ?',
    [req.user.id],
    (err, results) => {
      if (err || results.length === 0) {
        return res.status(401).json({ message: 'Invalid user' });
      }
      res.json({ user: results[0] });
    }
  );
});

export default router;
