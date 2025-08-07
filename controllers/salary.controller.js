// controllers/salary.controller.js
import express from 'express';
import db from '../config/db.js';

const router = express.Router();

router.get('/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    const [rows] = await db.execute(
      'SELECT * FROM salary WHERE user_id = ?', [userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("❌ Salary fetch error:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
