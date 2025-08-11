import { db } from '../config/db.js';

// ✅ Create Task
export const createTask = (req, res) => {
  const { title, description, status, due_date } = req.body;
  const assigned_to = req.user.id; // 🔹 auto from JWT

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  db.query(
    `INSERT INTO tasks (title, description, assigned_to, status, due_date) 
     VALUES (?, ?, ?, ?, ?)`,
    [title, description || null, assigned_to, status || 'pending', due_date || null],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Insert failed' });
      res.status(201).json({ id: result.insertId });
    }
  );
};



// ✅ Admin can get all tasks
export const getTasks = (req, res) => {
  db.query('SELECT * FROM tasks ORDER BY created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(results);
  });
};

// ✅ Get Task by ID
export const getTaskById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM tasks WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (results.length === 0) return res.status(404).json({ message: 'Task not found' });
    res.json(results[0]);
  });
};

// ✅ Update Task
export const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, status, due_date } = req.body;
  db.query(
    `UPDATE tasks 
     SET title = ?, description = ?, status = ?, due_date = ? 
     WHERE id = ?`,
    [title, description || null, status, due_date || null, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Update failed' });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Task not found' });
      res.json({ message: 'Task updated' });
    }
  );
};

// ✅ Delete Task
export const deleteTask = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tasks WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Delete failed' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Deleted' });
  });
};

// ✅ Get logged-in user's tasks
export const getMyTasks = (req, res) => {
  const user_id = req.user.id;
  db.query("SELECT * FROM tasks WHERE assigned_to = ?", [user_id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "DB error" });
    }
    res.json(results);
  });
};
