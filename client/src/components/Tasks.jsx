import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function TaskForm() {
  const { token } = useAuth();

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'pending',
    due_date: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/tasks', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Task created successfully');
      setForm({ title: '', description: '', status: 'pending', due_date: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating task');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Title:
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Description:
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </label>
      <label>
        Status:
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>
      <label>
        Due Date:
        <input
          type="date"
          name="due_date"
          value={form.due_date}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Create Task</button>
    </form>
  );
}
