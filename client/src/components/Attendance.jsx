import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Attendance = () => {
  const { user, token } = useAuth();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    if (!user || !token) return;
    axios
      .get("http://localhost:5000/api/attendance/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setRecords(res.data))
      .catch((err) => console.error(err));
  }, [user, token]);

  if (!user) {
    return <p>Please log in to view attendance.</p>;
  }

  return (
    <div>
      <h2>{user.name} — Attendance</h2>
      <ul>
        {records.map((r) => (
          <li key={r.id}>
            {r.date} - {r.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Attendance;
