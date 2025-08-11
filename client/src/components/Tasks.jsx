import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './TaskForm.css'; // Import the CSS file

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
    <div className="task-form-container">
      <div className="task-card">
        <h2 className="task-header">Create New Task</h2>
        <form className="task-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              className="form-input"
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter task description"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Status</label>
            <select 
              className="form-select" 
              name="status" 
              value={form.status} 
              onChange={handleChange}
            >
              <option value="pending">
                <span className="status-indicator status-pending"></span>
                Pending
              </option>
              <option value="in-progress">
                <span className="status-indicator status-in-progress"></span>
                In Progress
              </option>
              <option value="completed">
                <span className="status-indicator status-completed"></span>
                Completed
              </option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input
              className="form-input"
              type="date"
              name="due_date"
              value={form.due_date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          <button className="submit-button" type="submit">
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}