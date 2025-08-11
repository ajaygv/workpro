import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Salary = () => {
  const { user, token } = useAuth();
  const [salaryData, setSalaryData] = useState([]);

  useEffect(() => {
    if (!user || !token) return;
    axios
      .get("http://localhost:5000/api/salary/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setSalaryData(res.data))
      .catch((err) => console.error(err));
  }, [user, token]);

  if (!user) {
    return <p>Please log in to view salary information.</p>;
  }

  return (
    <div>
      <h2>{user.name} — Salary Details</h2>
      <ul>
        {salaryData.map((s) => (
          <li key={s.id}>
            {s.month_year}: Basic: {s.basic}, Allowances: {s.allowances}, Deductions: {s.deductions}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Salary;
