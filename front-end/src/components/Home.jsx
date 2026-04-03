import React from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Link } from "react-router-dom";

function Home({ onLoginClick }) {
  const expand = "lg"; // Set the desired breakpoint for the offcanvas

  return (
    <Navbar
      expand={expand}
      className="bg-body-transparent  slide-in "
      sticky="top"
    >
      <Container fluid>
        <Navbar.Brand href="#">
          <span className="text-danger rs">S</span>MART-<span className="text-danger rs">S</span>HOP
        </Navbar.Brand>
        <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
        <Navbar.Offcanvas
          id={`offcanvasNavbar-expand-${expand}`}
          aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
          placement="end"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
              Offcanvas
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="justify-content-end flex-grow-1 pe-3">
            <Nav.Link href="/" className="link-nav  text-white">Home</Nav.Link>
              <Nav.Link><Link to={'/shop-registration'} className="link-nav text-white">Signing up</Link></Nav.Link>
              {/* <Nav.Link ><Link to={'/user-registration'} className="link-nav text-white">User</Link></Nav.Link> */}
            </Nav>
            <Link to={'/'}>
            <Button variant="outline-success" onClick={ onLoginClick }>
              Login
            </Button>
            </Link>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default Home;
