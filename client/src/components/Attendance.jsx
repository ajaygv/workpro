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
    <form onSubmit={handleSubmit}>
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        required
      >
        <option value="">Select Status</option>
        <option value="present">Present</option>
        <option value="absent">Absent</option>
      </select>
      <input
        type="time"
        name="check_in"
        value={form.check_in}
        onChange={handleChange}
      />
      <input
        type="time"
        name="check_out"
        value={form.check_out}
        onChange={handleChange}
      />
      <textarea
        name="notes"
        placeholder="Notes"
        value={form.notes}
        onChange={handleChange}
      ></textarea>
      <button type="submit">Save Attendance</button>
    </form>
  );
}
