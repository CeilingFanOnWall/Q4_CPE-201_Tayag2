import React, { useState } from 'react'

function TaskCreateScreen() {
  const isAdmin = true;

  const [form, setForm] = useState({
    task_name: '',
    task_description: '',
    user_assigned: '',
    start_date: '',
    end_date: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.task_name || !form.user_assigned) {
      setError('Task, Name and User Assigned are required.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (!isAdmin) {
    return <div><h2>Access Denied</h2><p>Only admins can create task.</p></div>;
  }

  return (
    <div className="create-task-container" style={{ maxWidth: 500, margin: '0 auto' }}>
      <h2>Create Task</h2>
      {submitted ? (
        <div style={{ color: 'green', marginBottom: 20 }}>
          Task created successfully (this is also dummy, i still dont have a backend lmao, omega skill issue 😎)!
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Task Name<span style={{ color: 'red' }}>*</span></label><br />
            <input
              type="text"
              name="task_name"
              value={form.task_name}
              onChange={handleChange}
              required
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Task Description</label><br />
            <textarea
              name="task_description"
              value={form.task_description}
              onChange={handleChange}
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>User Assigned<span style={{ color: 'red' }}>*</span></label><br />
            <input
              type="text"
              name="user_assigned"
              value={form.user_assigned}
              onChange={handleChange}
              required
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Start Date</label><br />
            <input
              type="date"
              name="start_date"
              value={form.start_date}
              onChange={handleChange}
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>End Date</label><br />
            <input
              type="date"
              name="end_date"
              value={form.end_date}
              onChange={handleChange}
              style={{ width: '100%' }}
            />
          </div>
          {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
          <button type="submit" style={{ width: '100%' }}>Create Task</button>
        </form>
      )}
    </div>
  );
}

export default TaskCreateScreen