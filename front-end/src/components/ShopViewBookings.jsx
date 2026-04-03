// import React, { useEffect, useState } from "react";
// import ShopSidebar from "./ShopSidebar";
// import ShopNav from "./ShopNav";
// import axios from "axios";
// import api from "../api";

// function ShopViewBookings() {
//   const shopId = localStorage.getItem("shopobjId");
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!shopId) {
//       setError("Shop ID not found in local storage.");
//       setLoading(false);
//       return;
//     }

//     const fetchBookings = async () => {
//       try {
//         const response = 
//         // await axios.get(`http://localhost:8000/api/shop/${shopId}`);
//        await  api.get(`/bookings/shop/${shopId}`)
//         console.log(response);
        
//         // if (!response.ok) {
//         //   throw new Error("Failed to fetch bookings");
//         // }
//         // const data = await response.json();
//         setBookings(response.data);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBookings();
//   }, [shopId]);

//   return (
//     <div className="flex">
//       <ShopNav/>
//       <ShopSidebar />

//       {/* Main Content */}
//       <div className="p-6 w-full pt-4" style={{marginLeft:'300px'}}>
//         <h1 className="text-2xl font-bold mb-4 mt-5">Shop Bookings</h1>

//         {loading && <p className="text-gray-500">Loading bookings...</p>}
//         {error && <p className="text-red-500">{error}</p>}

//         {/* Bookings List */}
//         {/* {!loading && !error && bookings.length === 0 && (
//           <p className="text-gray-600">No bookings available.</p>
//         )} */}

//         {!loading && !error && bookings.length > 0 && (
//           <table className="w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border p-2">Customer</th>
//                 <th className="border p-2">Date</th>
//                 <th className="border p-2">product</th>
//                 {/* <th className="border p-2">Status</th> */}
//               </tr>
//             </thead>
//             <tbody>
//               {bookings.map((booking) => (
//                 <tr key={booking._id} className="border">
//                   <td className="border p-2">{booking.userId.userFullname}</td>
//                   <td className="border p-2">{new Date(booking.startDate).toLocaleDateString()}-{new Date(booking.endDate).toLocaleDateString()}</td>
//                   <td className="border p-2">{booking.productId?._id?.slice(-4) || "N/A"}</td>
//                   {/* <td className="border p-2">{booking.status}</td> */}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ShopViewBookings;
import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import ShopSidebar from "./ShopSidebar";
import ShopNav from "./ShopNav";
import api from "../api";

function ShopViewBookings() {
  const shopId = localStorage.getItem("shopobjId");

  const [bookings, setBookings] = useState([]);
  const [deliveryBoys, setDeliveryBoys] = useState([]);

  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedDeliveryBoy, setSelectedDeliveryBoy] = useState("");

  /* ================= FETCH BOOKINGS ================= */
  const fetchBookings = async () => {
    try {
      const res = await api.get(`/bookings/shop/${shopId}`);
      setBookings(res.data);
    } catch (err) {
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH DELIVERY BOYS ================= */
  const fetchDeliveryBoys = async () => {
    setModalLoading(true);
    try {
      const res = await api.get(`/deliveryboy/shop/${shopId}`);
      setDeliveryBoys(res.data);
    } catch (err) {
      alert("Failed to load delivery boys");
    } finally {
      setModalLoading(false);
    }
  };

  /* ================= OPEN MODAL ================= */
  const openAssignModal = (booking) => {
    setSelectedBooking(booking);
    setSelectedDeliveryBoy("");
    fetchDeliveryBoys();
    setShowModal(true);
  };

  /* ================= ASSIGN DELIVERY BOY ================= */
  const assignDeliveryBoy = async () => {
    if (!selectedDeliveryBoy) {
      alert("Please select delivery boy");
      return;
    }

    try {
      await api.put("/deliveryboy/assign", {
        bookingId: selectedBooking._id,
        deliveryBoyId: selectedDeliveryBoy,
      });

      alert("Delivery boy assigned");
      setShowModal(false);
      fetchBookings();
    } catch (err) {
      alert("Assignment failed");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  /* ================= UI ================= */
  return (
    <div className="flex">
      <ShopNav />
      <ShopSidebar />

      <div className="p-4 w-full" style={{ marginLeft: "300px", marginTop: "100px" }}>
        <h4 className="fw-bold mb-4">Booking Requests</h4>

        {loading && <Spinner animation="border" />}

        {!loading && (
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>City</th>
                <th>Booking Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {[...bookings]
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .map((booking) => (

                <tr key={booking._id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={`http://localhost:5000/uploads/${booking.productId?.image}`}
                        alt="product"
                        style={{
                          width: "45px",
                          height: "45px",
                          borderRadius: "50%",
                          objectFit: "cover",
                        }}
                      />
                      <span>{booking.productId?.productName}</span>
                    </div>
                  </td>

                  <td>{booking.userId?.userFullname}</td>
                  <td>{booking.userId?.phoneNumber}</td>
                  <td>{booking.userId?.city}</td>

                  <td>
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        booking.status === "Assigned"
                          ? "bg-success"
                          : "bg-warning"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td>
                    <Button
                      size="sm"
                      variant="primary"
                      disabled={booking.status === "Assigned"}
                      onClick={() => openAssignModal(booking)}
                    >
                      Assign
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ================= ASSIGN MODAL ================= */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Assign Delivery Boy</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {modalLoading ? (
            <Spinner animation="border" />
          ) : (
            <Form>
              <Form.Select
                value={selectedDeliveryBoy}
                onChange={(e) => setSelectedDeliveryBoy(e.target.value)}
              >
                <option value="">-- Select Delivery Boy --</option>
                {deliveryBoys.map((boy) => (
                  <option key={boy._id} value={boy._id}>
                    {boy.name}
                  </option>
                ))}
              </Form.Select>
            </Form>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={assignDeliveryBoy}>
            Assign
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default ShopViewBookings;
