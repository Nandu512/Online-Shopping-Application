import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../Products.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedSparePart, setSelectedSparePart] = useState(null);

  const token = localStorage.getItem("token");

  // 🔄 FETCH PRODUCT DETAILS
  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/products/products/${id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );
      setProduct(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // 🛒 ADD TO CART
  const handleAddToCart = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/cart/add/",
        {
          product: id,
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



  if (!product) return <div className="products-wrapper" style={{ display: 'flex', justifyContent: 'center', paddingTop: '100px', fontSize: '20px', color: '#6b7280' }}>Loading...</div>;

  return (
    <div className="products-wrapper">
      <div className="top-nav">
        <div className="brand-logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/products')}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          TechStore
        </div>

        <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: '8px 16px', borderRadius: '30px', maxWidth: '120px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back
        </button>
      </div>

      <div className="detail-container">
        
        <div className="detail-image-section">
          {product.image ? (
            <img src={`http://127.0.0.1:8000${product.image}`} alt={product.name} />
          ) : (
            <div style={{ color: '#9ca3af', fontSize: '20px' }}>No Image Available</div>
          )}
        </div>

        <div className="detail-info-section">
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-desc">{product.description}</p>
          
          <div className="detail-price">
            ₹{product.price}
            <span>In Stock</span>
          </div>

          <div className="detail-actions">
            <button onClick={handleAddToCart} className="btn btn-secondary" style={{ padding: '16px', fontSize: '16px' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              Add to Cart
            </button>
          </div>

          <div className="spare-parts-section">
            <h3 className="spare-parts-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
              Included Components / Spare Parts
            </h3>

            {product.spare_parts && product.spare_parts.length > 0 ? (
              product.spare_parts.map((sp) => (
                <div key={sp.id} className="spare-part-item" onClick={() => setSelectedSparePart(sp)} style={{ cursor: 'pointer' }}>
                  {sp.image && (
                    <img 
                      src={`http://127.0.0.1:8000${sp.image}`} 
                      alt={sp.name} 
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e5e7eb' }} 
                    />
                  )}
                  <span style={{ flex: 1, fontWeight: '500', color: '#374151' }}>{sp.name}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
              ))
            ) : (
              <p style={{ color: '#9ca3af', fontStyle: 'italic' }}>No separate components indicated for this item.</p>
            )}
          </div>
          
        </div>
      </div>

      {/* 🛒 SPARE PART BUY MODAL */}
      {selectedSparePart && (
        <div className="modal-overlay" onClick={() => setSelectedSparePart(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedSparePart(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            
            {selectedSparePart.image ? (
              <img src={`http://127.0.0.1:8000${selectedSparePart.image}`} alt={selectedSparePart.name} className="modal-image" />
            ) : (
              <div className="modal-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af' }}>No Image</div>
            )}
            
            <h3 className="modal-title">{selectedSparePart.name}</h3>
            
            <div className="detail-price" style={{ justifyContent: 'center', fontSize: '28px', marginBottom: '20px' }}>
              ₹{selectedSparePart.price}
            </div>
            
            <div className="detail-actions" style={{ gridTemplateColumns: '1fr', marginTop: '0', gap: '15px' }}>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '14px', width: '100%' }}
                onClick={async () => {
                  try {
                    await axios.post("http://127.0.0.1:8000/api/cart/add/", { spare_part: selectedSparePart.id, quantity: 1 }, { headers: { Authorization: `Token ${token}` } });
                    alert("Spare part added to cart");
                    navigate("/cart");
                  } catch (err) {
                    console.error(err);
                    alert("Login required or error adding spare part to cart");
                  }
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;