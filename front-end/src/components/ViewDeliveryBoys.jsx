import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ShopNav from "./ShopNav";
import ShopSidebar from "./ShopSidebar";

const ViewDeliveryBoys = () => {
  const [deliveryBoys, setDeliveryBoys] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const shopId = localStorage.getItem("shopobjId");

  const fetchDeliveryBoys = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/deliveryboy/shop/${shopId}`
      );
      setDeliveryBoys(res.data);
    } catch (err) {
      setError("Failed to load delivery boys");
    }
  };

  const deleteDeliveryBoy = async (id) => {
    if (!window.confirm("Are you sure you want to delete this delivery boy?"))
      return;

    try {
      await axios.delete(`http://localhost:5000/api/deliveryboy/${id}`);
      fetchDeliveryBoys();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  useEffect(() => {
    fetchDeliveryBoys();
  }, []);

  return (
    <>
      <ShopNav />
      <ShopSidebar />

      <div className="container mt-5 pt-5" style={{marginTop:'100px',width:'900px',marginLeft:'300px'}}>
        <div className="d-flex justify-content-between align-items-center mb-4">
  <h3 className="mb-0">Delivery Boys</h3>

  <button
    className="btn btn-success"
    onClick={() => navigate("/add-deliveryboy")}
  >
    + Add 
  </button>
</div>

        {error && <div className="alert alert-danger">{error}</div>}

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {deliveryBoys.length > 0 ? (
              deliveryBoys.map((boy) => (
                <tr key={boy._id}>
                  <td>
                    {boy.image ? (
                      <img
                        src={`http://localhost:5000/uploads/${boy.image}`}
                        alt=""
                        width="60"
                        height="60"
                        style={{ borderRadius: "50%" }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>{boy.name}</td>
                  <td>{boy.phoneNumber}</td>
                  <td>{boy.email}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() =>
                        navigate(`/edit-deliveryboy/${boy._id}`)
                      }
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteDeliveryBoy(boy._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No delivery boys found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ViewDeliveryBoys;
