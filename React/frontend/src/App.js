import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/Admindashboard";
import ManageProducts from "./components/admin/Managproducts";
import ManageSpareParts from "./components/admin/Managespareparts";
import ManageOrders from "./components/admin/Manageoders";
import Register from "./components/user/register";
import Login from "./components/user/Login";
import ProductList from "./components/user/ProductList";
import ProductDetail from "./components/user/ProductDetail";
import Cart from "./components/user/Cart";
import Orders from "./components/user/orders";
import ForgotPassword from "./components/user/Forgotpassword";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<ManageProducts />} />
        <Route path="/admin/spareparts" element={<ManageSpareParts />} />
        <Route path="/admin/orders" element={<ManageOrders />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </Router>
  );
}

export default App;