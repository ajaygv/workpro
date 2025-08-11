import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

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

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Month & Year:
        <input
          type="month"
          name="month_year"
          value={form.month_year}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Basic Salary:
        <input
          type="number"
          name="basic"
          value={form.basic}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Allowances:
        <input
          type="number"
          name="allowances"
          value={form.allowances}
          onChange={handleChange}
        />
      </label>
      <label>
        Deductions:
        <input
          type="number"
          name="deductions"
          value={form.deductions}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Save Salary</button>
    </form>
  );
}
