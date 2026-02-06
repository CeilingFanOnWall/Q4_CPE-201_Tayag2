import React from "react";

import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Container, Row, Col } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <Navbar expand="lg" bg="primary" variant="dark" collapseOnSelect>
        <Container fluid>
          <LinkContainer to="/">
            <Navbar.Brand href='/' className="my-brand">Project Management Dashboard</Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <LinkContainer to="/projects/create/">
                <Nav.Link>Create A Project</Nav.Link>
              </LinkContainer>
              <LinkContainer to="/users">
                <Nav.Link>User List</Nav.Link>
              </LinkContainer>
              <NavDropdown title="...." id="navbarScrollingDropdown">
                <NavDropdown.Item href="#action3">....</NavDropdown.Item>
                <NavDropdown.Item href="#action4">
                  ....
                </NavDropdown.Item>
                <NavDropdown.Divider /> 
                <NavDropdown.Item href="#action5">
                  ....
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="#" disabled>
                ....
              </Nav.Link>
            </Nav>
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;
