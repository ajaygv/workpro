import { db } from '../config/db.js';

// ✅ Get logged-in user's salary
export const getMySalary = (req, res) => {
  const user_id = req.user.id;
  db.query("SELECT * FROM salary WHERE user_id = ?", [user_id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "DB error" });
    }
    res.json(results);
  });
};


// ✅ Create Salary (logged-in user)
export const createSalary = (req, res) => {
  const { basic, allowances, deductions, month_year } = req.body;
  const user_id = req.user.id; // 🔹 pulled from JWT

  db.query(
    'INSERT INTO salary (user_id, basic, allowances, deductions, month_year) VALUES (?, ?, ?, ?, ?)',
    [user_id, basic || 0, allowances || 0, deductions || 0, month_year],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Insert failed' });
      res.status(201).json({ id: result.insertId });
    }
  );
};

// ✅ Get salaries of logged-in user
export const getMySalaries = (req, res) => {
  const user_id = req.user.id;
  db.query(
    'SELECT * FROM salary WHERE user_id = ? ORDER BY created_at DESC',
    [user_id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'DB error' });
      res.json(results);
    }
  );
};

// ✅ Update Salary (Admin/HR only)
export const updateSalary = (req, res) => {
  const { id } = req.params;
  const { basic, allowances, deductions } = req.body;
  db.query(
    'UPDATE salary SET basic = ?, allowances = ?, deductions = ? WHERE id = ?',
    [basic, allowances, deductions, id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Update failed' });
      res.json({ message: 'Salary updated' });
    }
  );
};

// ✅ Delete Salary (Admin only)
export const deleteSalary = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM salary WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Delete failed' });
    res.json({ message: 'Deleted' });
  });
};
