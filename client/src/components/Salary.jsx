import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Salary.css'; // Import the CSS file

export default function SalaryForm() {
  const { token } = useAuth();

  const [form, setForm] = useState({
    month_year: '',
    basic: '',
    allowances: '',
    deductions: ''
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/salary/me', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Salary saved successfully');
      setForm({ month_year: '', basic: '', allowances: '', deductions: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving salary');
      console.error(err);
    }
  };

  // Calculate gross and net salary
  const calculateGrossSalary = () => {
    const basic = parseFloat(form.basic) || 0;
    const allowances = parseFloat(form.allowances) || 0;
    return (basic + allowances).toFixed(2);
  };

  const calculateNetSalary = () => {
    const gross = calculateGrossSalary();
    const deductions = parseFloat(form.deductions) || 0;
    return (gross - deductions).toFixed(2);
  };

  return (
    <div className="salary-form-container">
      <div className="salary-card">
        <h2 className="salary-header">Salary Information</h2>
        <form className="salary-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Month & Year</label>
            <input
              className="form-input"
              type="month"
              name="month_year"
              value={form.month_year}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Basic Salary ($)</label>
            <input
              className="form-input"
              type="number"
              name="basic"
              value={form.basic}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              placeholder="Enter basic salary"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Allowances ($)</label>
            <input
              className="form-input"
              type="number"
              name="allowances"
              value={form.allowances}
              onChange={handleChange}
              min="0"
              step="0.01"
              placeholder="Enter allowances"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Deductions ($)</label>
            <input
              className="form-input"
              type="number"
              name="deductions"
              value={form.deductions}
              onChange={handleChange}
              min="0"
              step="0.01"
              placeholder="Enter deductions"
            />
          </div>
          
          <div className="salary-summary">
            <div className="summary-item">
              <span>Gross Salary:</span>
              <span className="summary-value">${calculateGrossSalary()}</span>
            </div>
            <div className="summary-item">
              <span>Net Salary:</span>
              <span className="summary-value">${calculateNetSalary()}</span>
            </div>
          </div>
          
          <button className="submit-button" type="submit">
            Save Salary
          </button>
        </form>
      </div>
    </div>
  );
}