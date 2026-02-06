import React, { useState } from 'react'

function ProjectCreateScreen() {
  const isAdmin = true;

  const [form, setForm] = useState({
    project_name: '',
    project_description: '',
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
    if (!form.project_name || !form.user_assigned) {
      setError('Project Name and User Assigned are required.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (!isAdmin) {
    return <div><h2>Access Denied</h2><p>Only admins can create projects.</p></div>;
  }

  return (
    <div className="create-project-container" style={{ maxWidth: 500, margin: '0 auto' }}>
      <h2>Create Project</h2>
      {submitted ? (
        <div style={{ color: 'green', marginBottom: 20 }}>
          Project created successfully (this is dummy, i dont have the imagination to do this without a backend lmao, call it skill issue😎)!
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Project Name<span style={{ color: 'red' }}>*</span></label><br />
            <input
              type="text"
              name="project_name"
              value={form.project_name}
              onChange={handleChange}
              required
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label>Project Description</label><br />
            <textarea
              name="project_description"
              value={form.project_description}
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
          <button type="submit" style={{ width: '100%' }}>Create Project</button>
        </form>
      )}
    </div>
  );
}

export default ProjectCreateScreen