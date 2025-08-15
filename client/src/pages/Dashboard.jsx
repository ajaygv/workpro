import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext"; // ✅ Import AuthContext
import './Dashboard.css';

export default function Dashboard() {
  const { user, logout, authLoading } = useAuth(); // ✅ Get user data and logout from context
  const [activePanel, setActivePanel] = useState("dashboard");

  useEffect(() => {
    if (!authLoading && !user) {
      window.location.href = "/";
    }
  }, [authLoading, user]);

  if (authLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) return null;

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>WORK-EZ PORTAL</h2>
          <div className="user-info">
            <div className="user-avatar">
              {user.username ? user.username.charAt(0).toUpperCase() : ""}
            </div>
            <div>
              <h3>{user.username}</h3>
              <p>{user.role.toUpperCase()}</p>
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
          <button onClick={() => window.location.href = "/attendance"}>
            <i className="fas fa-calendar-check"></i> Attendance
          </button>
          <button onClick={() => window.location.href = "/tasks"}>
            <i className="fas fa-tasks"></i> Tasks
          </button>
          <button onClick={() => window.location.href = "/leaves"}>
            <i className="fas fa-umbrella-beach"></i> Leave Requests
          </button>
          <button onClick={() => window.location.href = "/salary"}>
            <i className="fas fa-money-bill-wave"></i> Salary
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-header">
          <h1>Dashboard</h1>
          <div className="date-indicator">
            <i className="fas fa-calendar-day"></i> 
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        <div className="welcome-card">
          <div className="welcome-text">
            <h2>Welcome, {user.username}!</h2>
            <p>Here's what you can do today</p>
          </div>
        </div>

        {/* Role-specific panels */}
        <div className="dashboard-panels">
          {user.role === "admin" && (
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

          {user.role === "hr" && (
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

          {user.role === "employee" && (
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
        </div>
      </div>
    </div>
  );
}
