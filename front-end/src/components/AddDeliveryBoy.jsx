import React, { useState } from "react";
import axios from "axios";
import ShopNav from "./ShopNav";
import ShopSidebar from "./ShopSidebar";
import { useNavigate } from "react-router-dom";

const AddDeliveryBoy = () => {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    password: "",
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const shopId = localStorage.getItem("shopobjId");
const navigate= useNavigate()
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phoneNumber", formData.phoneNumber);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("shopId", shopId);
      if (image) data.append("image", image);

      const res = await axios.post(
        "http://localhost:5000/api/deliveryboy/",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setMessage(res.data.message);
      navigate('/view-deliveryboys')
      setFormData({ name: "", phoneNumber: "", email: "", password: "" });
      setImage(null);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <ShopNav />
      <ShopSidebar />

      <div className="container mt-5 pt-5" style={{marginTop:'100px',width:'900px',marginLeft:'300px'}}>
        <h3 className="text-center mb-4">Add Delivery Boy</h3>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="card p-4 shadow">
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label>Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label>Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="form-control"
            />
          </div>

          <button className="btn btn-primary w-100">
            Add Delivery Boy
          </button>
        </form>
      </div>
    </>
  );
};

export default AddDeliveryBoy;
