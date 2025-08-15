import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import './LoginRegister.css';

export default function LoginRegister() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user.role", res.data.role);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    try {
      await API.post("/auth/register", { name, email, password, role });
      setSuccessMessage("Registration successful! Please login.");
      setIsLogin(true);
      // Clear form
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError("");
    setSuccessMessage("");
  };

  return (
    <div className="login-register-container">
      <div className={`form-container ${isLogin ? "" : "register-mode"}`}>
        <div className="form-wrapper">
      
          <div className={`login-form ${isLogin ? "active" : ""}`}>
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Sign in to continue to your account</p>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            {successMessage && <div className="success-message">{successMessage}</div>}
            
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <i className="fas fa-envelope"></i>
              </div>
              
              <div className="input-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <i className="fas fa-lock"></i>
              </div>
              
              <button type="submit" className="submit-btn">
                Sign In
              </button>
            </form>
            
            <div className="form-footer">
              <p>Don't have an account? <span onClick={toggleForm}>Sign Up</span></p>
            </div>
          </div>
          
          {/* Register Form */}
          <div className={`register-form ${isLogin ? "" : "active"}`}>
            <div className="form-header">
              <h2>Create Account</h2>
              <p>Join us today to get started</p>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleRegister}>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <i className="fas fa-user"></i>
              </div>
              
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <i className="fas fa-envelope"></i>
              </div>
              
              <div className="input-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <i className="fas fa-lock"></i>
              </div>
              
              <div className="input-group">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <i className="fas fa-lock"></i>
              </div>
              
              <div className="input-group">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="role-select"
                >
                  <option value="employee">Employee</option>
                  <option value="hr">HR Manager</option>
                  <option value="admin">Admin</option>
                </select>
                <i className="fas fa-user-tag"></i>
              </div>
              
              <button type="submit" className="submit-btn">
                Create Account
              </button>
            </form>
            
            <div className="form-footer">
              <p>Already have an account? <span onClick={toggleForm}>Sign In</span></p>
            </div>
          </div>
        </div>
        
        <div className="decoration-panel">
          <div className="decoration-content">
            <h2>{isLogin ? "Hello, Friend!" : "Welcome Back!"}</h2>
            <p>
              {isLogin 
                ? "Enter your personal details and start your journey with us" 
                : "To keep connected with us please login with your personal info"}
            </p>
            <button className="toggle-btn" onClick={toggleForm}>
              {isLogin ? "SIGN UP" : "SIGN IN"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}