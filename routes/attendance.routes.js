import express from 'express';
import db from '../config/db.js';
import { verifyTokenMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyTokenMiddleware, (req, res) => {
  const userId = req.user.id;

  const query = 'SELECT * FROM attendance WHERE user_id = ?';
  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    res.status(200).json(results);
  });
});

export default router;
