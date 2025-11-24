import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

function MyNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand>Wiki DSZ</Navbar.Brand>
        <Navbar.Toggle aria-controls="wiki-navbar" />
        <Navbar.Collapse id="wiki-navbar">
          <Nav className="me-auto">
            
            <LinkContainer to="/">
              <Nav.Link>Inicio</Nav.Link>
            </LinkContainer>

            <LinkContainer to="/personajes">
              <Nav.Link>Personajes</Nav.Link>
            </LinkContainer>

            <LinkContainer to="/arcos">
              <Nav.Link>Arcos</Nav.Link>
            </LinkContainer>

            <LinkContainer to="/mutaciones">
              <Nav.Link>Mutaciones</Nav.Link>
            </LinkContainer>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;