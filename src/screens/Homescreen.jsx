import React from 'react';
import Projects from '../components/Projects.jsx';
import { Row, Col } from 'react-bootstrap';

import projects from '../projects.js';

function Homescreen() {
  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        {projects.map((project, idx) => (
          <div key={idx} style={{ marginBottom: '1rem' }}>
            <Projects project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Homescreen
