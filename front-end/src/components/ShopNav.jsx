import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Link, useNavigate } from "react-router-dom";

function ShopNav() {
    const expand = "lg";
    const navigate = useNavigate();  // Hook to navigate after logout
    const shopId = localStorage.getItem("shopobjId");
    const handleLogout = () => {
        localStorage.clear();  // Clear stored session data
        navigate("/");  // Redirect to the login page
    };
    const [newMessages, setNewMessages] = useState(0);

    useEffect(() => {
      const fetchMessages = async () => {
        try {
        //   const response = await axios.get(`http://localhost:5  000/getUnreadMessages/${shopId}`);
        //   setNewMessages(response.data.unreadCount); // Assuming API returns unread messages count
        } catch (err) {
          console.error('Error fetching messages:', err);
        }
      };
    
      fetchMessages();
    }, []);
    
    return (
        <div>
            <Navbar expand={expand} className="bg-body-tertiary slide-in" sticky="top" style={{ position: 'fixed', width: '100%' }}>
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
                                Menu
                            </Offcanvas.Title>
                        </Offcanvas.Header>
                        <Offcanvas.Body>
                            <Nav className="justify-content-end flex-grow-1 pe-3">
                                {/* <Nav.Link><Link to={'/shop-home'}>Home</Link></Nav.Link> */}
                                {/* <Nav.Link><Link to={'/add-product'}>Add Product</Link></Nav.Link> */}
                            {/* <Nav.Link><Link to={'/shopProductpending'}>Booking</Link></Nav.Link> */}
                                {/* <Nav.Link><Link to={'/viewcomplaints'}>Complaints</Link></Nav.Link> */}
                                {/* <Nav.Link><Link to={'/viewreview'}>Review</Link></Nav.Link> */}
                                {/* <Nav.Link>
  <Link to={'/view-messages'} className="position-relative">
    Messages <i className="fas fa-envelope"></i> */}
    {/* {newMessages > 0 && (
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        {newMessages}
      </span>
    )} */}
  {/* </Link>
</Nav.Link> */}

                                <Nav.Link>
                                    <Button variant="outline-danger" onClick={handleLogout}>
                                        Logout
                                    </Button>
                                </Nav.Link>
                            </Nav>
                        </Offcanvas.Body>
                    </Navbar.Offcanvas>
                </Container>
            </Navbar>
        </div>
    );
}

export default ShopNav;
