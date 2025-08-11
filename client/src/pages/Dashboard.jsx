import React, { useEffect, useState } from "react";
import './Dashboard.css';

export default function Dashboard() {
  const [role, setRole] = useState("");
  const [activePanel, setActivePanel] = useState("dashboard");

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (!storedRole) {
      window.location.href = "/";
    } else {
      setRole(storedRole);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>HR Portal</h2>
          <div className="user-info">
            <div className="user-avatar">
              {role.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3>{role.toUpperCase()}</h3>
              <p>Welcome back!</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={activePanel === "dashboard" ? "active" : ""}
            onClick={() => setActivePanel("dashboard")}
          >
            <i className="fas fa-tachometer-alt"></i> Dashboard
          </button>
          
          <button 
            className={activePanel === "attendance" ? "active" : ""}
            onClick={() => window.location.href = "/attendance"}
          >
            <i className="fas fa-calendar-check"></i> Attendance
          </button>
          
          <button 
            className={activePanel === "tasks" ? "active" : ""}
            onClick={() => window.location.href = "/tasks"}
          >
            <i className="fas fa-tasks"></i> Tasks
          </button>
          
          <button 
            className={activePanel === "leaves" ? "active" : ""}
            onClick={() => window.location.href = "/leaves"}
          >
            <i className="fas fa-umbrella-beach"></i> Leave Requests
          </button>
          
          <button 
            className={activePanel === "salary" ? "active" : ""}
            onClick={() => window.location.href = "/salary"}
          >
            <i className="fas fa-money-bill-wave"></i> Salary
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-header">
          <h1>Dashboard</h1>
          <div className="date-indicator">
            <i className="fas fa-calendar-day"></i> {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        <div className="welcome-card">
          <div className="welcome-text">
            <h2>Welcome, {role.toUpperCase()}!</h2>
            <p>Here's what you can do today</p>
          </div>
          <div className="stats">
            <div className="stat-item">
              <i className="fas fa-calendar"></i>
              <div>
                <h3>28</h3>
                <p>Days Present</p>
              </div>
            </div>
            <div className="stat-item">
              <i className="fas fa-tasks"></i>
              <div>
                <h3>5</h3>
                <p>Active Tasks</p>
              </div>
            </div>
            <div className="stat-item">
              <i className="fas fa-coins"></i>
              <div>
                <h3>$4,850</h3>
                <p>This Month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Role-specific panels */}
        <div className="dashboard-panels">
          {role === "admin" && (
            <div className="panel admin-panel">
              <h2><i className="fas fa-crown"></i> Admin Panel</h2>
              <ul>
                <li><i className="fas fa-users"></i> Manage Users</li>
                <li><i className="fas fa-clipboard-list"></i> View All Attendance</li>
                <li><i className="fas fa-money-check-alt"></i> Manage Salaries</li>
                <li><i className="fas fa-tasks"></i> Assign Tasks</li>
                <li><i className="fas fa-chart-line"></i> Performance Reports</li>
                <li><i className="fas fa-cog"></i> System Settings</li>
              </ul>
            </div>
          )}

          {role === "hr" && (
            <div className="panel hr-panel">
              <h2><i className="fas fa-user-tie"></i> HR Panel</h2>
              <ul>
                <li><i className="fas fa-eye"></i> View & Approve Attendance</li>
                <li><i className="fas fa-id-card"></i> Manage Employee Records</li>
                <li><i className="fas fa-file-invoice-dollar"></i> View Salaries</li>
                <li><i className="fas fa-file-contract"></i> Manage Contracts</li>
                <li><i className="fas fa-chart-pie"></i> HR Analytics</li>
                <li><i className="fas fa-bullhorn"></i> Announcements</li>
              </ul>
            </div>
          )}

          {role === "employee" && (
            <div className="panel employee-panel">
              <h2><i className="fas fa-user"></i> Employee Panel</h2>
              <ul>
                <li><i className="fas fa-calendar-alt"></i> Check My Attendance</li>
                <li><i className="fas fa-wallet"></i> View My Salary</li>
                <li><i className="fas fa-clipboard-check"></i> View My Tasks</li>
                <li><i className="fas fa-file-medical"></i> Submit Leave Request</li>
                <li><i className="fas fa-chart-bar"></i> Performance Review</li>
                <li><i className="fas fa-gift"></i> Benefits</li>
              </ul>
            </div>
          )}

          {/* Quick Actions Card */}
          <div className="panel quick-actions">
            <h2><i className="fas fa-bolt"></i> Quick Actions</h2>
            <div className="actions-grid">
              <button onClick={() => window.location.href = "/attendance"}>
                <i className="fas fa-fingerprint"></i> Check In
              </button>
              <button onClick={() => window.location.href = "/tasks"}>
                <i className="fas fa-plus"></i> Create Task
              </button>
              <button onClick={() => window.location.href = "/leaves"}>
                <i className="fas fa-umbrella-beach"></i> Request Leave
              </button>
              <button onClick={() => window.location.href = "/salary"}>
                <i className="fas fa-file-invoice"></i> Salary Slip
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2><i className="fas fa-history"></i> Recent Activity</h2>
          <ul>
            <li>
              <i className="fas fa-check-circle success"></i>
              <div>
                <p>You checked in today at 9:05 AM</p>
                <small>Today, 9:05 AM</small>
              </div>
            </li>
            <li>
              <i className="fas fa-tasks warning"></i>
              <div>
                <p>Task "Q3 Report" is due tomorrow</p>
                <small>Yesterday, 3:45 PM</small>
              </div>
            </li>
            <li>
              <i className="fas fa-coins info"></i>
              <div>
                <p>August salary has been processed</p>
                <small>Aug 31, 2023</small>
              </div>
            </li>
            <li>
              <i className="fas fa-calendar-check primary"></i>
              <div>
                <p>Your leave request for Sep 10-12 was approved</p>
                <small>Aug 28, 2023</small>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}