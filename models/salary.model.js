// models/SalaryModel.js
import db from '../db/db.js';

const SalaryModel = {
  async addSalary({ userId, month, year, amount, status }) {
    const [result] = await db.query(
      'INSERT INTO salary (user_id, month, year, amount, status) VALUES (?, ?, ?, ?, ?)',
      [userId, month, year, amount, status]
    );
    return result.insertId;
  },

  async getSalaryByUser(userId) {
    const [rows] = await db.query(
      'SELECT * FROM salary WHERE user_id = ? ORDER BY year DESC, month DESC',
      [userId]
    );
    return rows;
  }
};

export default SalaryModel;
