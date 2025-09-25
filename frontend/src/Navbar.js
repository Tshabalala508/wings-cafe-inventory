import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ marginBottom: "20px", backgroundColor: "#f0f0f0", padding: "10px" }}>
      <Link to="/" style={{ margin: "10px" }}>Dashboard</Link>
      <Link to="/products" style={{ margin: "10px" }}>Products</Link>
      <Link to="/sales" style={{ margin: "10px" }}>Sales</Link>
      <Link to="/reports" style={{ margin: "10px" }}>Reports</Link>
    </nav>
  );
}

export default Navbar;
