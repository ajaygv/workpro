// models/AttendanceModel.js
import db from '../db/db.js';

const AttendanceModel = {
  async markAttendance({ userId, date, status }) {
    const [result] = await db.query(
      'INSERT INTO attendance (user_id, date, status) VALUES (?, ?, ?)',
      [userId, date, status]
    );
    return result.insertId;
  },

  async getUserAttendance(userId) {
    const [rows] = await db.query(
      'SELECT * FROM attendance WHERE user_id = ? ORDER BY date DESC',
      [userId]
    );
    return rows;
  }
};

export default AttendanceModel;
