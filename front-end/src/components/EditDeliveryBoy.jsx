import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import ShopNav from "./ShopNav";
import ShopSidebar from "./ShopSidebar";

const EditDeliveryBoy = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBoy = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/deliveryboy/${id}`
        );
        setFormData({
          name: res.data.name,
          phoneNumber: res.data.phoneNumber,
          email: res.data.email,
        });
      } catch (err) {
        setError("Failed to fetch delivery boy");
      }
    };

    fetchBoy();
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phoneNumber", formData.phoneNumber);
      data.append("email", formData.email);
      if (image) data.append("image", image);

      await axios.put(
        `http://localhost:5000/api/deliveryboy/${id}`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      navigate("/view-deliveryboys");
    } catch (err) {
      setError("Update failed");
    }
  };

  return (
    <>
      <ShopNav />
      <ShopSidebar />

      <div className="container mt-5 pt-5"style={{marginTop:'100px',width:'900px',marginLeft:'300px'}}>
        <h3 className="text-center mb-4">Edit Delivery Boy</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="card p-4 shadow">
          <div className="mb-3">
            <label>Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label>Phone</label>
            <input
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
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
              disabled
            />
          </div>

          <div className="mb-3">
            <label>Update Image</label>
            <input
              type="file"
              className="form-control"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <button className="btn btn-success w-100">
            Update Delivery Boy
          </button>
        </form>
      </div>
    </>
  );
};

export default EditDeliveryBoy;
