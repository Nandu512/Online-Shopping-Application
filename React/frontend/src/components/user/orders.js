import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Products.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // 🔒 CHECK LOGIN
  useEffect(() => {
    if (!token) {
      alert("Please login first");
      navigate("/login");
    } else {
      fetchOrders();
    }
  }, []);

  // 🔄 FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/orders/",
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      console.log("Orders fetched:", res.data);
      setOrders(res.data);

    } catch (err) {
      console.error("Error fetching orders:", err);
      alert("Error fetching orders. Please try again.");
    }
  };
  

  // ❌ REMOVE ORDER ITEM
  const handleRemove = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/orders/remove/${id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      alert("Order item removed");
      fetchOrders(); // 🔄 refresh list

    } catch (err) {
      console.error(err);
      alert("Error removing order item");
    }
  };

  return (
    <div className="products-wrapper">
      <div className="prod-bg-shape prod-shape1"></div>
      <div className="prod-bg-shape prod-shape2"></div>

      <div className="top-nav" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 10, marginBottom: '20px', alignItems: 'center' }}>
        <button onClick={() => navigate('/products')} className="btn btn-secondary" style={{ padding: '8px 16px', borderRadius: '30px', maxWidth: '160px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Shop
        </button>
        <button onClick={fetchOrders} className="btn btn-primary" style={{ padding: '8px 16px', borderRadius: '30px' }}>
          🔄 Refresh Orders
        </button>
      </div>
      
      <div className="detail-container">
        <h2 className="page-title">My Orders</h2>

        {orders.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '50px 20px' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 20px', display: 'block' }}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <p style={{ fontSize: '20px', color: '#94a3b8' }}>You haven't placed any orders yet.</p>
            <button onClick={() => navigate("/products")} className="btn btn-primary" style={{ marginTop: '30px', maxWidth: '200px', margin: '30px auto 0' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              Browse Products
            </button>
          </div>
        ) : (
          <div className="glass-card">
            {orders.map((order) => (
              <div key={order.id} className="spare-part-item" style={{ padding: '20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>{order.product_name}</h3>
                  <p style={{ margin: '0 0 8px 0', color: '#94a3b8', fontSize: '15px' }}>Quantity: {order.quantity}</p>
                  <p style={{ margin: '0', color: '#22c55e', fontSize: '16px', fontWeight: 'bold' }}>
                    Price: ₹{order.price ? order.price.toFixed(2) : '0.00'}
                  </p>
                  <p style={{ margin: '5px 0 0 0', color: '#22c55e', fontSize: '18px', fontWeight: 'bold' }}>
                    Total: ₹{order.total_price ? order.total_price.toFixed(2) : '0.00'}
                  </p>
                </div>

                <button
                  onClick={() => handleRemove(order.id)}
                  className="btn btn-warning"
                  style={{ flex: 'none', width: 'auto', padding: '10px 15px', marginLeft: '15px' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  Cancel Order
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;