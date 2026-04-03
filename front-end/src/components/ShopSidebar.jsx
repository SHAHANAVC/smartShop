import React from "react";
import { useNavigate } from "react-router-dom";
import './shopSidebar.css'
const ShopSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { path: "/shop-home", label: "Dashboard", icon: "fas fa-home" },
    // { path: "/add-product", label: "Add Product", icon: "fas fa-plus" },
    { path: "/view-product", label: " Products", icon: "fas fa-box" },
    { path: "/shopviewbookings", label: " Bookings", icon: "fas fa-calendar" },
    { path: "/viewcomplaints", label: " Complaints", icon: "fas fa-comments" },
    // { path: "/add-deliveryboy", label: "Add Delivery Boy", icon: "fas fa-motorcycle" },
{ path: "/view-deliveryboys", label: "View Delivery Boys", icon: "fas fa-users" }

  ];

  return (
    <div className="sidebar">
      <h5>Shop Dashboard</h5>
      <ul>
        {menuItems.map((item) => (
          <li key={item.path}>
            <button onClick={() => navigate(item.path)} className="shop-sidebarbutton">
              <i className={item.icon}></i> {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShopSidebar;
