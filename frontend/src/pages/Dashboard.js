import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.map(p => ({ ...p, sold: p.sold || 0 })));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalSales = products.reduce((sum, p) => sum + (p.sold || 0), 0);
  const totalProfit = products.reduce((sum, p) => sum + ((p.sold || 0) * (p.price - p.cost)), 0);

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading dashboard...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>Dashboard</h1>

      {/* Summary Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", marginTop: "40px" }}>
        <div style={{ backgroundColor: "#3498db", color: "white", padding: "30px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <h2>Total Stock</h2>
          <p style={{ fontSize: "24px" }}>{totalStock}</p>
        </div>
        <div style={{ backgroundColor: "#2ecc71", color: "white", padding: "30px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <h2>Total Sales</h2>
          <p style={{ fontSize: "24px" }}>{totalSales}</p>
        </div>
        <div style={{ backgroundColor: "#e74c3c", color: "white", padding: "30px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <h2>Total Profit</h2>
          <p style={{ fontSize: "24px" }}>R {totalProfit}</p>
        </div>
      </div>

      {/* Menu */}
      <h2 style={{ marginTop: "50px", textAlign: "center" }}>Menu</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
        {products.map(p => (
          <div key={p.id} style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "20px", width: "200px", backgroundColor: "#f9f9f9", textAlign: "center" }}>
            <h3>{p.name}</h3>
            <p><strong>Category:</strong> {p.category}</p>
            <p><strong>Price:</strong> R {p.price}</p>
            <p><strong>Stock:</strong> {p.quantity}</p>
            <p><strong>Sold:</strong> {p.sold}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
