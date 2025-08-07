// controllers/attendance.controller.js
import db from '../config/db.js';

export const getAttendanceByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const [rows] = await db.execute(
      'SELECT * FROM attendance WHERE user_id = ?', [userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("❌ Attendance fetch error:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
