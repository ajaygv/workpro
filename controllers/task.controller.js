// controllers/task.controller.js
import db from '../config/db.js';


export const assignTask = async (req, res) => {
  const { userId, task, deadline } = req.body;
  await db.execute(
    'INSERT INTO tasks (user_id, task, deadline) VALUES (?, ?, ?)',
    [userId, task, deadline]
  );
  res.json({ message: 'Task assigned' });
};

export const getTasks = async (req, res) => {
  const userId = req.params.userId;
  const [rows] = await db.execute('SELECT * FROM tasks WHERE user_id = ?', [userId]);
  res.json(rows);
};
