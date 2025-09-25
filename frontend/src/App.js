import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";

const App = () => {
  // Central state for products
  const [products, setProducts] = useState([
    { id: 1, name: "Salad", category: "Food", price: 50, cost: 30, quantity: 20, sold: 0 },
    { id: 2, name: "Beef Stew", category: "Food", price: 70, cost: 50, quantity: 15, sold: 0 },
    { id: 3, name: "Juice", category: "Drink", price: 20, cost: 10, quantity: 30, sold: 0 },
    // add other products here
  ]);

  return (
    <Router>
      <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        
        {/* Navigation */}
        <nav style={{ backgroundColor: "#2c3e50", padding: "15px", display: "flex", gap: "20px" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>
          <Link to="/products" style={{ color: "white", textDecoration: "none" }}>Products</Link>
          <Link to="/sales" style={{ color: "white", textDecoration: "none" }}>Sales</Link>
          <Link to="/reports" style={{ color: "white", textDecoration: "none" }}>Reports</Link>
        </nav>

        {/* Page Content */}
        <div style={{ flex: 1, padding: "20px", backgroundColor: "#f5f6fa" }}>
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route path="/products" element={<Products products={products} setProducts={setProducts} />} />
            <Route path="/sales" element={<Sales products={products} setProducts={setProducts} />} />
            <Route path="/reports" element={<Reports products={products} />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer style={{
          padding: "20px",
          textAlign: "center",
          backgroundColor: "#2c3e50",
          color: "white",
          fontSize: "14px"
        }}>
          &copy; {new Date().getFullYear()} Wings Cafe Inventory. All rights reserved.
        </footer>
      </div>
    </Router>
  );
};

export default App;
