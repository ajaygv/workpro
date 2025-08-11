import React, { useState } from "react";
import axios from "axios";

export default function AttendanceForm() {
  const [form, setForm] = useState({
    date: "",
    status: "",
    check_in: "",
    check_out: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must log in first");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/attendance",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      alert("Attendance saved!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error saving attendance");
    }
  };

  return (
    <form className="attendance-form" onSubmit={handleSubmit}>
  <div className="form-group">
    <label className="form-label">
      Date <span className="required-indicator"></span>
    </label>
    <input
      className="form-input"
      type="date"
      name="date"
      value={form.date}
      onChange={handleChange}
      required
    />
  </div>

  <div className="form-group">
    <label className="form-label">
      Status <span className="required-indicator"></span>
    </label>
    <select
      className="form-select"
      name="status"
      value={form.status}
      onChange={handleChange}
      required
    >
      <option value="">Select Status</option>
      <option value="present">Present</option>
      <option value="absent">Absent</option>
    </select>
  </div>

  <div className="form-group">
    <label className="form-label">Check-in/Check-out Times</label>
    <div className="time-inputs">
      <input
        className="form-input"
        type="time"
        name="check_in"
        value={form.check_in}
        onChange={handleChange}
      />
      <input
        className="form-input"
        type="time"
        name="check_out"
        value={form.check_out}
        onChange={handleChange}
      />
    </div>
  </div>

  <div className="form-group">
    <label className="form-label">Notes</label>
    <textarea
      className="form-textarea"
      name="notes"
      placeholder="Enter any additional notes..."
      value={form.notes}
      onChange={handleChange}
    ></textarea>
  </div>

  <button className="submit-btn" type="submit">
    Save Attendance
  </button>
</form>
  );
}
