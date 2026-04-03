import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, InputGroup, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import uuid from "react-uuid";
import Home from "./Home";
import api from "../api";

function ShopRegistration() {
  const [validated, setValidated] = useState(false);
  const [location, setLocation] = useState({ lat: "", lng: "" });
  const [error, setError] = useState("");
  const [shopName, setShopName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [shopCity, setCity] = useState("");
  const [shopEmail, setEmail] = useState("");
  const [shopImage, setShopImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [shopState, setState] = useState("");
  const [shopPassword, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [shopId] = useState(uuid().slice(0, 4));
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    const form = event.currentTarget;
    event.preventDefault();

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    await addShop();
  };

  const addShop = async () => {
    if (!shopImage) {
      setError("Please select an image for the shop.");
      return;
    }

    try {
      setLoading(true);
      const shopFormData = new FormData();
      shopFormData.append("shopId", shopId);
      shopFormData.append("shopName", shopName);
      shopFormData.append("ownerName", ownerName);
      shopFormData.append("shopCity", shopCity);
      shopFormData.append("shopEmail", shopEmail);
      shopFormData.append("shopPassword", shopPassword);
      shopFormData.append("shopState", shopState);
      shopFormData.append("location[lat]", location.lat);
      shopFormData.append("location[lng]", location.lng);
      shopFormData.append("shopImage", shopImage);

      const reg = await api.post("/shop/register", shopFormData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(reg.data.message || "Shop registered successfully");
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Failed to register shop.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setShopImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setError("");
      },
      (err) => setError("Error getting location: " + err.message)
    );
  };

  return (
    <div className="bghome">
      <Home />
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={9} xl={8}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4 p-md-5">
                <h2 className="text-center fw-bold mb-4">Shop Registration</h2>

                <Form noValidate validated={validated} onSubmit={handleSubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Shop Name</Form.Label>
                        <Form.Control
                          required
                          placeholder="Enter shop name"
                          onChange={(e) => setShopName(e.target.value)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Owner Name</Form.Label>
                        <Form.Control
                          required
                          placeholder="Enter owner name"
                          onChange={(e) => setOwnerName(e.target.value)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Email</Form.Label>
                        <InputGroup>
                          <InputGroup.Text>@</InputGroup.Text>
                          <Form.Control
                            type="email"
                            required
                            placeholder="Enter email"
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          required
                          placeholder="Create password"
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>City</Form.Label>
                        <Form.Control
                          required
                          placeholder="City"
                          onChange={(e) => setCity(e.target.value)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>State</Form.Label>
                        <Form.Control
                          required
                          placeholder="State"
                          onChange={(e) => setState(e.target.value)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Latitude</Form.Label>
                        <Form.Control
                          value={location.lat}
                          placeholder="Latitude"
                          onChange={(e) => setLocation({ ...location, lat: e.target.value })}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Longitude</Form.Label>
                        <Form.Control
                          value={location.lng}
                          placeholder="Longitude"
                          onChange={(e) => setLocation({ ...location, lng: e.target.value })}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Button variant="outline-primary" onClick={getLocation}>
                        Get Current Location
                      </Button>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Form.Label>Shop Image</Form.Label>
                        <Form.Control type="file" required onChange={handleImageChange} />
                      </Form.Group>
                    </Col>

                    {preview && (
                      <Col md={12} className="text-center">
                        <Image
                          src={preview}
                          rounded
                          thumbnail
                          style={{ maxHeight: 200 }}
                          className="mt-2"
                        />
                      </Col>
                    )}
                  </Row>

                  {error && <p className="text-danger mt-3">{error}</p>}

                  <div className="d-grid mt-4">
                    <Button type="submit" size="lg" disabled={loading}>
                      {loading ? "Submitting..." : "Register Shop"}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ShopRegistration;
