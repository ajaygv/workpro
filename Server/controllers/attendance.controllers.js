import {db} from "../config/db.js";

// ✅ Get logged-in user's attendance
export const getMyAttendance = (req, res) => {
  const user_id = req.user.id;
  db.query("SELECT * FROM attendance WHERE user_id = ?", [user_id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "DB error" });
    }
    res.json(results);
  });
};


// ✅ Create attendance
export const createAttendance = (req, res) => {
  const { date, status, check_in, check_out, notes } = req.body;
  const user_id = req.user.id;

  if (!date || !status) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  db.query(
    "INSERT INTO attendance (user_id, date, status, check_in, check_out, notes) VALUES (?, ?, ?, ?, ?, ?)",
    [user_id, date, status, check_in || null, check_out || null, notes || null],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Insert failed", error: err.message });
      }

      db.query("SELECT * FROM attendance WHERE id = ?", [result.insertId], (err, results) => {
        if (err || results.length === 0) {
          return res.status(201).json({ id: result.insertId });
        }
        res.status(201).json(results[0]);
      });
    }
  );
};

// ✅ Get attendance for logged-in user
export const getAttendanceByUser = (req, res) => {
  const user_id = req.user.id;
  db.query("SELECT * FROM attendance WHERE user_id = ? ORDER BY date DESC", [user_id], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error" });
    res.json(results);
  });
};

// ✅ Update attendance record
export const updateAttendance = (req, res) => {
  const { id } = req.params;
  const { date, status, check_in, check_out, notes } = req.body;
  const user_id = req.user.id;

  db.query(
    "UPDATE attendance SET date=?, status=?, check_in=?, check_out=?, notes=? WHERE id=? AND user_id=?",
    [date, status, check_in || null, check_out || null, notes || null, id, user_id],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Update failed" });
      if (result.affectedRows === 0) return res.status(404).json({ message: "Record not found" });
      res.json({ message: "Attendance updated successfully" });
    }
  );
};

// ✅ Delete attendance record
export const deleteAttendance = (req, res) => {
  const { id } = req.params;
  const user_id = req.user.id;

  db.query("DELETE FROM attendance WHERE id=? AND user_id=?", [id, user_id], (err, result) => {
    if (err) return res.status(500).json({ message: "Delete failed" });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Attendance deleted successfully" });
  });
};
