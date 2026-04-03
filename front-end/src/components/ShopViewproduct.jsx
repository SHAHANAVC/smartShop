import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import ShopSidebar from "./ShopSidebar";
import ShopNav from "./ShopNav";
import DisplayStarRating from "./DisplayStarRating";
import "./ShopViewProduct.css";

function ShopViewProduct() {
  const [products, setProducts] = useState([]);
  const shop_Loginid = localStorage.getItem("shopobjId");
  const navigate = useNavigate();

  const getProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/product/shop/${shop_Loginid}`
      );
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
  let res=  await axios.delete(`http://localhost:5000/api/product/${id}`);
  console.log(res);
  
    getProduct();
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <>
      <ShopNav />
      <ShopSidebar />

      <div
        className="container"
        style={{ marginTop: "100px", width: "900px", marginLeft: "300px" }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Shop Products</h2>
          <Button variant="success" onClick={() => navigate("/add-product")}>
            + Add New Product
          </Button>
        </div>

        <div className="row">
          {products.length ? (
            products.map((product) => (
              <div
                className="col-lg-4 col-md-4 col-sm-6 mb-4 d-flex justify-content-center"
                key={product._id}
              >
                <div className="product-card">
                  {/* Image */}
                  <div className="product-image-wrapper">
                    <img
                      src={`http://localhost:5000/uploads/${product.image}`}
                      alt={product.productName}
                      className="product-image"
                    />
                  </div>

                  {/* Body */}
                  <div className="product-body">
                    <h6 className="product-title">
                      {product.productName}
                    </h6>

                    <p className="product-desc">
                      {product.description}
                    </p>

                    <div className="product-price">
                      ₹ {product.price}
                    </div>

                    <div className="product-meta">
                      {product.category} • {product.status}
                    </div>

                    <DisplayStarRating
                      averageRating={product.rating?.averageRating || 0}
                    />

                    {/* Buttons */}
                    <div className="product-actions">
                      <Link to={`/updateproduct/${product._id}`}>
                        <Button size="sm" variant="primary">
                          Edit
                        </Button>
                      </Link>

                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => deleteProduct(product._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No products found</p>
          )}
        </div>
      </div>
    </>
  );
}

export default ShopViewProduct;
