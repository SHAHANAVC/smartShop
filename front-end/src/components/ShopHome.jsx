// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { Image } from 'react-bootstrap';
// import ShopNav from './ShopNav';
// import ShopViewProduct from './ShopViewproduct';
// import ShopSidebar from './ShopSidebar';

// const ShopHome = () => {
  
//   const [shopData, setShopData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//     const shop_Loginid= localStorage.getItem('shopid')
//     console.log(shop_Loginid);
//     const fetchShop = async () => {
//       try {
//           const response = await axios.get(`http://localhost:5000/api/shop/home/${shop_Loginid}`);
//           console.log('Response:', response.data); // Accessing response data correctly
//           localStorage.setItem('shopobjId',response.data._id)
//           setShopData(response.data); // Save data to state
//       } catch (err) {
//           console.error('Error fetching shop data:', err);
//           setError(err); // Handle error state
//       } finally {
//           setLoading(false); // Set loading to false after fetching
//       }
//   };

//   useEffect(() => {
     
//           fetchShop(); // Fetch data if shop_Loginid is available
//   }, [shop_Loginid]); // Dependency array

//   // Conditional rendering based on loading, error, and data state
//   if (loading) {
//       return <div>Loading...</div>;
//   }

//   if (error) {
//       return <div>Error fetching shop data: {error.message}</div>;
//   }

//   return (
    
//     <>
//             <ShopNav/>
//             <ShopSidebar/>
//           <div className="shop-home pt-5 mt-5">
//                 {shopData ? (
//                     <div className='d-flex flex-wrap align-items-center justify-content-center' >
//                       <div>
//                        <Image src={`http://localhost:5000/uploads/${shopData.shopImage}`} roundedCircle style={{ width: '300px', height: '300px' }} />
//                        </div>
//                        <div className='p-2'>
//                         <h1 className='text-center'>Welcome to {shopData.shopName}</h1>
//                         <p> {shopData.ownerName}</p>
//                         <p> {shopData.shopEmail}</p>
//                         <p> Latitude: {shopData.location.lat}, Longitude: {shopData.location.lng}</p>
//                         </div>
//                         </div>


// ) : (
//   <div>No shop data found.</div>
// )}
// </div>
 

 



//     </>
//   )
// }

// export default ShopHome
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Card, Dropdown, Image, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import ShopNav from './ShopNav';
import ShopSidebar from './ShopSidebar';
// import './shopDashboard.css';

const ShopHome = () => {
  const [shopData, setShopData] = useState(null);
  const navigate = useNavigate();

  const shop_Loginid = localStorage.getItem('shopid');

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/shop/home/${shop_Loginid}`)
      .then((res) => {
        setShopData(res.data);
        localStorage.setItem('shopobjId', res.data._id);
      });
  }, [shop_Loginid]);

  if (!shopData) return <div>Loading...</div>;

  return (
    <>
      <ShopNav />

      {/* Top Right Profile */}
      <div className="top-profile">
        <Dropdown align="end">
          <Dropdown.Toggle variant="light">
            <Image
              src={`http://localhost:5000/uploads/${shopData.shopImage}`}
              roundedCircle
              width="42"
              height="42"
            />
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Header>{shopData.shopName}</Dropdown.Header>
            <Dropdown.ItemText>{shopData.ownerName}</Dropdown.ItemText>
            <Dropdown.ItemText>{shopData.shopEmail}</Dropdown.ItemText>
            <Dropdown.Divider />
            <Dropdown.Item onClick={() => navigate('/shop-profile')}>
              View Profile
            </Dropdown.Item>
            <Dropdown.Item
              className="text-danger"
              onClick={() => {
                localStorage.clear();
                navigate('/shop-login');
              }}
            >
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      <ShopSidebar />

      <div className="dashboard-container">
        {/* Welcome Banner */}
        <div className="welcome-banner shadow-sm">
          <h2>Welcome back, {shopData.shopName} 👋</h2>
          <p>Manage your products, orders and business here.</p>
        </div>

        {/* Stats Cards */}
        <div className="row g-4 mt-2">
          <StatCard title="Products" icon="fas fa-box" />
          <StatCard title="Bookings" icon="fas fa-calendar-check" />
          <StatCard title="Complaints" icon="fas fa-comments" />
          <StatCard title="Delivery Boys" icon="fas fa-users" />
        </div>

        {/* Quick Actions */}
        <div className="quick-actions mt-5">
          <h4>Quick Actions</h4>
          <div className="d-flex gap-3 flex-wrap">
            <ActionButton
              label="Add Product"
              icon="fas fa-plus"
              onClick={() => navigate('/add-product')}
            />
            <ActionButton
              label="View Orders"
              icon="fas fa-receipt"
              onClick={() => navigate('/shopviewbookings')}
            />
            <ActionButton
              label="View Complaints"
              icon="fas fa-comments"
              onClick={() => navigate('/viewcomplaints')}
            />
          </div>
        </div>
      </div>
    </>
  );
};

const StatCard = ({ title, icon }) => (
  <div className="col-md-3">
    <Card className="stat-card shadow-sm">
      <Card.Body>
        <i className={`${icon} stat-icon`}></i>
        <h5>{title}</h5>
        <p className="text-muted">View details</p>
      </Card.Body>
    </Card>
  </div>
);

const ActionButton = ({ label, icon, onClick }) => (
  <Button className="action-btn" onClick={onClick}>
    <i className={`${icon} me-2`}></i>
    {label}
  </Button>
);

export default ShopHome;

// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Image } from 'react-bootstrap';
// import ShopNav from './ShopNav';
// import ShopAddProduct from './ShopAddProduct';
// import ShopViewProduct from './ShopViewProduct';
// import ShopProductStatus from './ShopProductStatus';
// import ViewComplaints from './ViewComplaints';
// import axios from 'axios';

// const Sidebar = ({ onNavigate }) => (
//   <div className="sidebar" style={{ width: '250px', height: '100vh', background: '#f8f9fa', padding: '20px' ,position:'fixed',top:'80px'}}>
//     <h5>Shop Dashboard</h5>
//     <ul className="list-unstyled mt-5">
//       <li>
//         <button  onClick={() => onNavigate('/shop-home')} className='shop-sidebarbutton '>
//           Dashboard
//         </button>
//       </li>
//       <li>
//         <button onClick={() => onNavigate('/add-product')} className='shop-sidebarbutton mt-4'>
//           Add Product
//         </button>
//       </li>
//       <li>
//         <button onClick={() => onNavigate('/view-product')} className='shop-sidebarbutton mt-4'>
//           View Products
//         </button>
//       </li>
//       <li>
//         <button onClick={() => onNavigate('/get-bookings')} className='shop-sidebarbutton mt-4'>
//           Get Bookings
//         </button>
//       </li>
//       <li>
//         <button onClick={() => onNavigate('/view-complaints')} className='shop-sidebarbutton mt-4'>
//           View Complaints
//         </button>
//       </li>
//     </ul>
//   </div>
// );

// const ShopHome = () => {
//   const [currentPage, setCurrentPage] = useState('/shop-home');
//   const [shopData, setShopData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const shopLoginId = localStorage.getItem('shopid');

//   // Fetch shop details
//   useEffect(() => {
//     const fetchShopDetails = async () => {
//       try {
//         const response = await axios.get(`http://localhost:8000/getshop/${shopLoginId}`);
//         console.log(response);
        
//         setShopData(response.data);
//          localStorage.setItem('shopobjId',response.data._id)
//       } catch (err) {
//         console.error('Error fetching shop data:', err);
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchShopDetails();
//   }, [shopLoginId]);

//   const renderContent = () => {
//     if (loading) return <div>Loading...</div>;
//     if (error) return <div>Error fetching shop data: {error.message}</div>;

//     switch (currentPage) {
//       case '/shop-home':
//         return shopData ? (
//           <div>
//             <div className="d-flex align-items-center">
//               <Image
//                 src={`http://localhost:8000/uploads/${shopData.shopImage}`}
//                 roundedCircle
//                 style={{ width: '150px', height: '150px', marginRight: '20px' }}
//               />
//               <div>
//                 <h2>Welcome to {shopData.shopName}</h2>
//                 <p>Owner: {shopData.ownerName}</p>
//                 <p>Email: {shopData.shopEmail}</p>
//                 <p>
//                   Location: Latitude {shopData.location.lat}, Longitude {shopData.location.lng}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div>No shop data found.</div>
//         );
//       case '/add-product':
//         return <ShopAddProduct />;
//       case '/view-product':
//         return <ShopViewProduct />;
//       case '/get-bookings':
//         return <ShopProductStatus />;
//       case '/view-complaints':
//         return <ViewComplaints />;
//       default:
//         return <h3>Page not found</h3>;
//     }
//   };

//   const handleNavigate = (path) => {
//     window.history.pushState(null, '', path); // Update the URL
//     setCurrentPage(path); // Update the state
//   };

//   return (
//     <>
//       <ShopNav />
//       <Container fluid className='mt-5 pt-5'>
//         <Row>
//           <Col md={3}>
//             <Sidebar onNavigate={handleNavigate} />
//           </Col>
//           <Col md={9}>
//             <div className="main-content p-4">{renderContent()}</div>
//           </Col>
//         </Row>
//       </Container>
//     </>
//   );
// };

// export default ShopHome;

