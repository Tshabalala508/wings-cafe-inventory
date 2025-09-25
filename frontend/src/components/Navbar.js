import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#4CAF50" }}>
      <Link to="/" style={{ margin: "0 15px", color: "white", textDecoration: "none" }}>Dashboard</Link>
      <Link to="/products" style={{ margin: "0 15px", color: "white", textDecoration: "none" }}>Products</Link>
      <Link to="/sales" style={{ margin: "0 15px", color: "white", textDecoration: "none" }}>Sales</Link>
      <Link to="/reports" style={{ margin: "0 15px", color: "white", textDecoration: "none" }}>Reports</Link>
    </nav>
  );
}

export default Navbar;
