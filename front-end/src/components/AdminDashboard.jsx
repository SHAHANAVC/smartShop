import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { 
  FaStore, 
  FaUsers,
  FaArrowRight
} from "react-icons/fa";
import api from "../api";
import Admin from "./Admin";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [counts, setCounts] = useState({ shops: 0, users: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    
    // Fetch counts data
    api.get('/auth/counts')
      .then((response) => {
        setCounts({ 
          shops: response.data.shops, 
          users: response.data.users 
        });
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching stats:", error);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="admin-dashboard">
      {/* Navbar */}
      <Admin />

      {/* Dashboard Main Section */}
      <Container className="">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="dashboard-subtitle">
            Overview of your platform statistics
          </p>
        </div>

        {/* Statistics Section */}
        <Row className="mb-5">
          <Col lg={6} className="mb-4">
            <Card className="stat-card shop-card">
              <Card.Body>
                <div className="stat-content">
                  <div className="stat-icon">
                    <FaStore />
                  </div>
                  <div className="stat-details">
                    <Card.Title className="stat-title">Total Shops</Card.Title>
                    {isLoading ? (
                      <div className="loading-placeholder"></div>
                    ) : (
                      <div className="stat-number">{counts.shops}</div>
                    )}
                    <Card.Text className="stat-description">
                      All registered shops on the platform
                    </Card.Text>
                  </div>
                </div>
                <Button 
                  variant="light" 
                  as={Link} 
                  to="/viewshops"
                  className="stat-button"
                >
                  Manage Shops <FaArrowRight className="ms-2" />
                </Button>
              </Card.Body>
            </Card>
          </Col>
          
          <Col lg={6} className="mb-4">
            <Card className="stat-card user-card">
              <Card.Body>
                <div className="stat-content">
                  <div className="stat-icon">
                    <FaUsers />
                  </div>
                  <div className="stat-details">
                    <Card.Title className="stat-title">Total Users</Card.Title>
                    {isLoading ? (
                      <div className="loading-placeholder"></div>
                    ) : (
                      <div className="stat-number">{counts.users}</div>
                    )}
                    <Card.Text className="stat-description">
                      All registered users on the platform
                    </Card.Text>
                  </div>
                </div>
                <Button 
                  variant="light" 
                  as={Link} 
                  to="/viewuser"
                  className="stat-button"
                >
                  Manage Users <FaArrowRight className="ms-2" />
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Quick Actions */}
        <Row>
          <Col md={6} className="mb-4">
            <Card className="action-card">
              <Card.Body className="text-center">
                <Card.Title>Manage Shops</Card.Title>
                <Card.Text className="mb-4">
                  Add, edit, or remove shops and manage their details.
                </Card.Text>
                <Button 
                  variant="primary" 
                  as={Link} 
                  to="/viewshops"
                  className="action-button"
                >
                  Go to Shops
                </Button>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6} className="mb-4">
            <Card className="action-card">
              <Card.Body className="text-center">
                <Card.Title>Manage Users</Card.Title>
                <Card.Text className="mb-4">
                  View, edit, or delete user accounts as needed.
                </Card.Text>
                <Button 
                  variant="success" 
                  as={Link} 
                  to="/viewuser"
                  className="action-button"
                >
                  Go to Users
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Summary Section */}
        <Card className="summary-card mt-4">
          <Card.Body className="text-center">
            <h5 className="mb-0">
              Platform Status: <span className="text-success">All Systems Operational</span>
            </h5>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default AdminDashboard;