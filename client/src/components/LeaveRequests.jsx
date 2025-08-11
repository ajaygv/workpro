import React, { useState, useEffect } from "react";
import axios from "axios";

const LeaveRequests = ({ user }) => {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({
    start_date: "",
    end_date: "",
    reason: ""
  });

  // Load leave requests based on role
  useEffect(() => {
    if (!user) return;

    const fetchRequests = async () => {
      try {
        let url;
        if (user.role === "admin" || user.role === "hr") {
          url = "http://localhost:5000/api/leaves";
        } else {
          url = `http://localhost:5000/api/leaves/user/${user.id}`;
        }

        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });

        setRequests(res.data);
      } catch (err) {
        console.error("Error loading leave requests", err);
      }
    };

    fetchRequests();
  }, [user]);

  // Submit leave request
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/leaves", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      if (user.role === "admin" || user.role === "hr") {
        const res = await axios.get("http://localhost:5000/api/leaves", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        setRequests(res.data);
      } else {
        const res = await axios.get(
          `http://localhost:5000/api/leaves/user/${user.id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
        setRequests(res.data);
      }

      setForm({
        start_date: "",
        end_date: "",
        reason: ""
      });
    } catch (err) {
      console.error("Error creating leave request", err);
    }
  };

  // Approve / Reject leave request
  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/leaves/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }
      );
      setRequests(prev =>
        prev.map(r => (r.id === id ? { ...r, status } : r))
      );
    } catch (err) {
      console.error("Error updating leave status", err);
    }
  };

  return (
    <div>
      <h2>Leave Requests</h2>

      {user.role === "employee" && (
        <form onSubmit={handleSubmit}>
          <input
            type="date"
            value={form.start_date}
            onChange={e => setForm({ ...form, start_date: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.end_date}
            onChange={e => setForm({ ...form, end_date: e.target.value })}
            required
          />
          <textarea
            placeholder="Reason"
            value={form.reason}
            onChange={e => setForm({ ...form, reason: e.target.value })}
            required
          />
          <button type="submit">Submit Request</button>
        </form>
      )}

      <ul>
        {requests.map(req => (
          <li key={req.id}>
            {req.start_date} to {req.end_date} — {req.reason} — Status: {req.status}
            {(user.role === "admin" || user.role === "hr") && req.status === "pending" && (
              <>
                <button onClick={() => handleStatusChange(req.id, "approved")}>
                  Approve
                </button>
                <button onClick={() => handleStatusChange(req.id, "rejected")}>
                  Reject
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeaveRequests;
