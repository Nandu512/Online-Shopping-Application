import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Admin.css";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  // 🔄 FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/orders/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      setOrders(res.data);

    } catch (err) {
      console.error(err);
      alert("Error fetching orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="admin-wrapper">
      <div className="admin-header">
        <h2 className="admin-title">View All Orders</h2>
        <div className="admin-nav">
          <button onClick={() => window.location.href="/admin/dashboard"} className="admin-btn admin-btn-outline">
            Dashboard
          </button>
        </div>
      </div>

      <div className="admin-list-container">
        <div className="admin-list-header">
          Recent Orders ({orders.length})
        </div>

        {orders.length === 0 ? (
          <div style={{ padding: '30px', textAlign: 'center', color: '#64748b' }}>No orders found in the system.</div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="admin-list-item">
              <div className="item-info">
                <h4>Order #{order.id} — {order.product_name || "Unknown Product"}</h4>
                {order.user && <p>User ID: {order.user}</p>}
                {order.created_at && <p>Date: {new Date(order.created_at).toLocaleString()}</p>}
                <div className="item-price" style={{ color: '#0f172a' }}>Quantity: {order.quantity}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageOrders;