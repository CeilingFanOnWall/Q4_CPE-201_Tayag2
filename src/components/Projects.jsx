import React from 'react';
import { Card, Button, Table, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import projects from '../projects';
import Accordion from 'react-bootstrap/Accordion';

function Projects({project}) {
  return (
    <Container>
      <Accordion>
        <Accordion.Item eventKey="0">
          <Accordion.Header>{project.project_name}</Accordion.Header>
          <Accordion.Body>
            <p>{project.project_description}</p>
            <p>Status: {project.status}</p>
            <p>Hours Consumed: {project.hours_consumed}</p>
            <p>Start Date: {project.start_date}</p>
            <p>End Date: {project.end_date}</p>
            <Link to={`/projects/${project.project_id}`}>view link</Link>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </Container>
  );
}

export default Projects
