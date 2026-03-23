import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Products.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // 🔄 FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/products/products/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🛒 ADD TO CART
  const handleAddToCart = async (productId) => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/cart/add/",
        {
          product: productId,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      alert("Added to cart");
      navigate("/cart");

    } catch (err) {
      console.error(err);
      alert("Login required");
    }
  };

  return (
    <div className="products-wrapper">
      <div className="top-nav">
        <div className="brand-logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/products')}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          TechStore
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button onClick={() => navigate('/orders')} className="btn btn-secondary" style={{ padding: '8px 16px', borderRadius: '30px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            My Orders
          </button>
          <button onClick={() => navigate('/cart')} className="btn btn-secondary" style={{ padding: '8px 16px', borderRadius: '30px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            Cart
          </button>
          <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} className="btn btn-warning" style={{ padding: '8px 16px', borderRadius: '30px', background: '#fef2f2', border: '1px solid #fecaca' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          </button>
        </div>
      </div>

      <div className="hero-banner">
        <h1 className="hero-title">High-Performance Tech & Components</h1>
        <p className="hero-subtitle">Upgrade your workstation with our premium selection of state-of-the-art products and precision spare parts.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            {product.image ? (
              <img
                src={`http://127.0.0.1:8000${product.image}`}
                alt={product.name}
              />
            ) : (
              <div style={{ height: '240px', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af' }}>No Image</div>
            )}
            
            <div className="product-card-body">
              <h3 className="prod-title">{product.name}</h3>
              <p className="prod-desc">{product.description}</p>
              <div className="prod-price">₹{product.price}</div>

              <div className="btn-group">
                <button
                  onClick={() =>
                    (window.location.href = `/product/${product.id}`)
                  }
                  className="btn btn-secondary"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  Details
                </button>

                <button
                  onClick={() => handleAddToCart(product.id)}
                  className="btn btn-primary"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                  Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;