import React from 'react'
import { Link, useParams, Router } from 'react-router-dom';
import { Row, Col, Image, ListGroup, Card, Button } from 'react-bootstrap';

import { useEffect, useState } from 'react';
import axios from 'axios';
import projects from '../projects';
import { LinkContainer } from 'react-router-bootstrap';

function DetailScreen() {
    const { id } = useParams();
    const project = projects.find((p) => p.project_id === parseInt(id));
    if (!project) return <div>Project not found.</div>;

    return (
      <div style={{ maxWidth: 600, margin: '2rem auto', padding: '1.5rem', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <h2 style={{ color: '#2196f3', marginBottom: '1rem' }}>{project.project_name}</h2>
        <div style={{ marginBottom: '1.5rem' }}>
          <strong>Description:</strong> <span>{project.project_description}</span><br />
          <strong>Status:</strong> <span>{project.status}</span><br />
          <strong>Hours Consumed:</strong> <span>{project.hours_consumed}</span><br />
          <strong>Start Date:</strong> <span>{project.start_date}</span><br />
          <strong>End Date:</strong> <span>{project.end_date}</span>
        </div>
        <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>Tasks</h3>
        {project.tasks && project.tasks.length > 0 ? (
          <div>
            {project.tasks.map((task, idx) => (
              <div key={idx} style={{ border: '1px solid #eee', borderRadius: '6px', padding: '1rem', marginBottom: '1rem', background: '#f9f9f9' }}>
                <strong>Task Name:</strong> <span>{task.task_name}</span><br />
                <strong>Description:</strong> <span>{task.task_description}</span><br />
                <strong>Status:</strong> <span>{task.status}</span><br />
                <strong>Hours Consumed:</strong> <span>{task.hours_consumed}</span><br />
                <strong>User Assigned:</strong> <span>{task.user_assigned}</span><br />
                <strong>Start Date:</strong> <span>{task.start_date}</span><br />
                <strong>End Date:</strong> <span>{task.end_date}</span>
              </div>
            ))}
                <LinkContainer to={`/projects/${project.project_id}/task/create`}>
                    <Link>Create New Task</Link>
                </LinkContainer>
          </div>
        ) : (
            
          <div>No tasks found for this project.</div>
        )}
      </div>
    );
}

export default DetailScreen
