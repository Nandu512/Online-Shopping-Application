import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Products.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // 🔒 CHECK LOGIN + LOAD RAZORPAY
  useEffect(() => {
    if (!token) {
      alert("Please login first");
      navigate("/login");
    } else {
      fetchCart();
    }

    // Load Razorpay script
    if (!window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // 🔄 FETCH CART
  const fetchCart = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/cart/view/",
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      setCartItems(res.data);

      // 💰 Calculate total
      const totalPrice = res.data.reduce((sum, item) => {
        const price = item.product_price || item.spare_part_price || 0;
        return sum + price * item.quantity;
      }, 0);

      setTotal(totalPrice);

    } catch (err) {
      console.error(err);
      alert("Error fetching cart");
    }
  };

  // ❌ REMOVE ITEM
  const handleRemove = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/cart/remove/${id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      alert("Item removed");
      fetchCart();

    } catch (err) {
      console.error(err);
      alert("Error removing item");
    }
  };

  // 💳 CHECKOUT (RAZORPAY)
  const handleCheckout = async () => {
    if (loading) return;

    try {
      setLoading(true);

      // 1️⃣ Create Razorpay order
      const res = await axios.post(
        "http://127.0.0.1:8000/api/orders/create-payment/",
        {},
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      if (res.data.error) {
        alert("Create-payment error: " + res.data.error);
        setLoading(false);
        return;
      }

      if (!res.data.order_id || !res.data.amount || !res.data.key) {
        alert("Create-payment did not provide valid order credentials.");
        setLoading(false);
        return;
      }

      const options = {
        key: res.data.key,
        amount: res.data.amount,
        currency: "INR",
        name: "Hardware Shop",
        description: "Order Payment",
        order_id: res.data.order_id,

        // ✅ VERIFY PAYMENT
        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              "http://127.0.0.1:8000/api/orders/verify-payment/",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Token ${token}`,
                },
              }
            );

            if (verifyRes.data.error) {
              alert("Payment verification failed");
              setLoading(false);
            } else {
              alert("✅ Payment successful & Order placed!");

              setCartItems([]);
              setTotal(0);
              setLoading(false);

              navigate("/orders");
            }

          } catch (err) {
            console.error("Verify error:", err);
            alert("Payment verification failed");
            setLoading(false);
          }
        },

        prefill: {
          name: "Customer",
          email: "customer@example.com",
        },

        theme: {
          color: "#22c55e",
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      if (!window.Razorpay) {
        alert("Razorpay not loaded. Refresh page.");
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error("Checkout error:", err);
      const errorMessage = err.response?.data?.error || err.message || "Unknown error";
      alert("Payment failed: " + errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="products-wrapper">
      <div className="prod-bg-shape prod-shape1"></div>
      <div className="prod-bg-shape prod-shape2"></div>

      <div className="detail-container">
        <h2 className="page-title">Your Cart</h2>

        {cartItems.length === 0 ? (
          <div className="glass-card" style={{ textAlign: "center", padding: "50px" }}>
            <p>Your cart is empty</p>

            <button
              onClick={() => navigate("/products")}
              className="btn btn-primary"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="glass-card">
            {cartItems.map((item) => (
              <div key={item.id} className="spare-part-item">
                <div>
                  <h3>{item.product_name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    ₹{((item.product_price || item.spare_part_price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="btn btn-warning"
                >
                  Remove
                </button>
              </div>
            ))}

            <h3>Total: ₹{total.toFixed(2)}</h3>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="btn btn-success"
            >
              {loading ? "Processing..." : "Checkout 💳"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;