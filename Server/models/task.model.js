// models/TaskModel.js
import db from '../db/db.js';

const TaskModel = {
  async assignTask({ userId, title, description, dueDate }) {
    const [result] = await db.query(
      'INSERT INTO tasks (user_id, title, description, due_date) VALUES (?, ?, ?, ?)',
      [userId, title, description, dueDate]
    );
    return result.insertId;
  },

  async getUserTasks(userId) {
    const [rows] = await db.query(
      'SELECT * FROM tasks WHERE user_id = ? ORDER BY due_date ASC',
      [userId]
    );
    return rows;
  }
};

export default TaskModel;
