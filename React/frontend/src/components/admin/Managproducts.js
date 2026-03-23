import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Admin.css";

const ManageProducts = () => {

  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  // 🔄 GET PRODUCTS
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

  // ➕ ADD PRODUCT
  const handleAddProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    if (image) {
      formData.append("image", image);
    }

    try {
      if (editingId) {
        await axios.put(
          `http://127.0.0.1:8000/api/products/products/${editingId}/`,
          formData,
          {
            headers: {
              Authorization: `Token ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        alert("Product Updated");
        setEditingId(null);
      } else {
        await axios.post(
          "http://127.0.0.1:8000/api/products/create/",
          formData,
          {
            headers: {
              Authorization: `Token ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        alert("Product Added");
      }

      setName("");
      setDescription("");
      setPrice("");
      setImage(null);

      fetchProducts(); // refresh list

    } catch (err) {
      console.error(err);
      alert(editingId ? "Error updating product" : "Error adding product");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ❌ DELETE PRODUCT
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/products/products/${id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      alert("Product Deleted");

      fetchProducts();

    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  };

  return (
    <div className="admin-wrapper">
      <div className="admin-header">
        <h2 className="admin-title">Manage Products</h2>
        <div className="admin-nav">
          <button onClick={() => window.location.href="/admin/dashboard"} className="admin-btn admin-btn-outline">
            Dashboard
          </button>
        </div>
      </div>

      <div className="admin-form-container">
        <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#1e293b' }}>
          {editingId ? "Edit Product" : "Add New Product"}
        </h3>
        <form onSubmit={handleAddProduct} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="admin-input"
            required
          />

          <input
            type="number"
            placeholder="Price (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="admin-input"
            required
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="admin-input"
            style={{ gridColumn: '1 / -1' }}
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="admin-input"
            style={{ gridColumn: '1 / -1' }}
          />

          <button type="submit" className="admin-btn admin-btn-primary" style={{ gridColumn: '1 / -1', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            {editingId ? "Update Product" : "Publish Product"}
          </button>
          
          {editingId && (
            <button 
              type="button" 
              className="admin-btn admin-btn-outline" 
              style={{ gridColumn: '1 / -1', justifyContent: 'center', marginTop: '-10px' }}
              onClick={() => {
                setEditingId(null);
                setName("");
                setDescription("");
                setPrice("");
                setImage(null);
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      <div className="admin-list-container">
        <div className="admin-list-header">
          Current Inventory ({products.length})
        </div>

        {products.map((product) => (
          <div key={product.id} className="admin-list-item">
            <div className="item-info">
              <h4>{product.name}</h4>
              <p>{product.description}</p>
              <div className="item-price">₹ {product.price}</div>
              {product.image && (
                <img
                  src={`http://127.0.0.1:8000${product.image}`}
                  alt={product.name}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', marginTop: '10px' }}
                />
              )}
            </div>

            <div style={{ display: 'flex' }}>
              <button onClick={() => handleEdit(product)} className="admin-btn admin-btn-outline" style={{ marginRight: '10px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                Edit
              </button>
              <button onClick={() => handleDelete(product.id)} className="admin-btn admin-btn-danger">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProducts;