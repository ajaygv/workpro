import { db } from '../config/db.js';

// ✅ Get logged-in user's salary
export const getMySalary = async (req, res) => {
  try {
    const salaries = await Salary.find({ user: req.user.id });
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching salary", error: error.message });
  }
};



// ✅ Create Salary (logged-in user)
export const createSalary = (req, res) => {
  const { month_year, basic, allowances = 0, deductions = 0 } = req.body;
  const user_id = req.user.id;

  if (!month_year || !basic) {
    return res.status(400).json({ message: 'month_year and basic salary are required' });
  }

  const sql = `
    INSERT INTO salary (user_id, month_year, basic, allowances, deductions)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [user_id, month_year, basic, allowances, deductions], (err, result) => {
    if (err) {
      console.error('DB Insert error:', err);
      return res.status(500).json({ message: 'Error saving salary', error: err.message });
    }
    res.status(201).json({ message: 'Salary saved successfully', id: result.insertId });
  });
};

// ✅ Get salaries of logged-in user
export const getMySalaries = (req, res) => {
  const user_id = req.user.id;
  const sql = `SELECT * FROM salary WHERE user_id = ? ORDER BY created_at DESC`;

  db.query(sql, [user_id], (err, results) => {
    if (err) {
      console.error('DB Select error:', err);
      return res.status(500).json({ message: 'Error fetching salaries', error: err.message });
    }
    res.json(results);
  });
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
