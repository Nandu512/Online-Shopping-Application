import React, { useState } from "react";
import axios from "axios";
import "../Auth.css";

const Login = () => {
  const [email, setEmail] = useState("");   // ✅ changed
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/accounts/login/",
        {
          email: email,   // ✅ clean now
          password: password,
        }
      );

      // Save token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      // Redirect
      window.location.href = "/products";

    } catch (error) {
      console.error(error.response || error);
      alert(error.response?.data?.error || "Invalid Credentials");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-page">

        <a href="/admin/login" className="admin-link-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
          Admin Portal
        </a>

        <div className="bg-shape shape1"></div>
        <div className="bg-shape shape2"></div>
        <div className="bg-shape shape3"></div>

        <div className="auth-container">
          <div className="auth-header">
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Log in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">

            {/* ✅ EMAIL FIELD */}
            <div className="input-group">
              <input
                type="email"   // ✅ changed
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-input"
                required
              />
              <label className="input-label">Email</label> {/* ✅ changed */}
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16v16H4z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
            </div>

            {/* PASSWORD */}
            <div className="input-group">
              <input
                type="password"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
                required
              />
              <label className="input-label">Password</label>
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
            </div>

            <button type="submit" className="auth-button">
              Log In
            </button>

            <p style={{ textAlign: "center", marginTop: "20px", color: "#94a3b8", fontSize: "15px" }}>
              Forgot your password?{" "}
              <a href="/forgot-password" style={{ color: "#3b82f6", fontWeight: "600" }}>
                Reset here
              </a>
            </p>

            <p style={{ textAlign: "center", marginTop: "20px", color: "#94a3b8", fontSize: "15px" }}>
              Don't have an account?{" "}
              <a href="/register" style={{ color: "#3b82f6", fontWeight: "600" }}>
                Register here
              </a>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;