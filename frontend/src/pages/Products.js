import React, { useState, useEffect } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch products
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new product
  const handleAdd = () => {
    if (!formData.name || !formData.category) return alert("Fill all required fields");
    const newProduct = {
      ...formData,
      id: products.length ? products[products.length - 1].id + 1 : 1,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      sold: 0,
    };

    setProducts([...products, newProduct]);
    setFormData({ name: "", description: "", category: "", price: "", quantity: "" });

    fetch("http://localhost:5000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
  };

  // Start editing
  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
    });
  };

  // Update product
  const handleUpdate = () => {
    if (!formData.name || !formData.category) return alert("Fill all required fields");

    const updatedProducts = products.map((p) =>
      p.id === editingId ? { ...p, ...formData, price: Number(formData.price), quantity: Number(formData.quantity) } : p
    );
    setProducts(updatedProducts);
    setEditingId(null);
    setFormData({ name: "", description: "", category: "", price: "", quantity: "" });

    fetch(`http://localhost:5000/products/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
  };

  // Delete product
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setProducts(products.filter((p) => p.id !== id));

    fetch(`http://localhost:5000/products/${id}`, { method: "DELETE" });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f5f6fa", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "30px" }}>Products</h1>

      {/* Form */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "30px", justifyContent: "center" }}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", minWidth: "150px" }}
        />
        <input
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", minWidth: "180px" }}
        />
        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", minWidth: "150px" }}
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", minWidth: "100px" }}
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", minWidth: "100px" }}
        />
        {editingId ? (
          <button
            onClick={handleUpdate}
            style={{ padding: "10px 20px", backgroundColor: "#ff9800", color: "white", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}
          >
            Update
          </button>
        ) : (
          <button
            onClick={handleAdd}
            style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}
          >
            Add
          </button>
        )}
      </div>

      {/* Product Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#fff",
              padding: "20px",
              minWidth: "250px",
              flex: "1 1 200px",
              textAlign: "center",
            }}
          >
            <h3 style={{ color: "#2c3e50" }}>{p.name}</h3>
            <p style={{ margin: "5px 0" }}>{p.description}</p>
            <p style={{ margin: "5px 0" }}>Category: {p.category}</p>
            <p style={{ margin: "5px 0" }}>Price: M{p.price}</p>
            <p style={{ margin: "5px 0" }}>Stock: {p.quantity}</p>
            <p style={{ margin: "5px 0", fontWeight: "bold" }}>Sold: {p.sold || 0}</p>
            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => handleEdit(p)}
                style={{ marginRight: "10px", padding: "8px 15px", backgroundColor: "#2196F3", color: "white", borderRadius: "5px", cursor: "pointer" }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                style={{ padding: "8px 15px", backgroundColor: "#f44336", color: "white", borderRadius: "5px", cursor: "pointer" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
