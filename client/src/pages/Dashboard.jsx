import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [role, setRole] = useState("");

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (!storedRole) {
      window.location.href = "/";
    } else {
      setRole(storedRole);
    }
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {role.toUpperCase()}!</p>

      {role === "admin" && (
        <div>
          <h2>Admin Panel</h2>
          <ul>
            <li>Manage Users</li>
            <li>View All Attendance</li>
            <li>Manage Salaries</li>
            <li>Assign Tasks</li>
          </ul>
        </div>
      )}

      {role === "hr" && (
        <div>
          <h2>HR Panel</h2>
          <ul>
            <li>View & Approve Attendance</li>
            <li>Manage Employee Records</li>
            <li>View Salaries</li>
          </ul>
        </div>
      )}

      {role === "employee" && (
        <div>
          <h2>Employee Panel</h2>
          <ul>
            <li>Check My Attendance</li>
            <li>View My Salary</li>
            <li>View My Tasks</li>
          </ul>
        </div>
      )}
      <a href="/attendance">Go to Attendance</a>
      <a href="/tasks">Go to Tasks</a>
      <a href="/leaves">Go to Leave Requests</a>
      <a href="/salary">Go to Salary</a>

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}
