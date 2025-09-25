import React, { useEffect, useState } from "react";

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleQuantityChange = (id, qty) => {
    setCart({ ...cart, [id]: parseInt(qty) || 0 });
  };

  const sellProducts = () => {
    const itemsToSell = Object.entries(cart)
      .filter(([id, qty]) => qty > 0)
      .map(([id, qty]) => ({ id: Number(id), quantity: qty }));

    if (itemsToSell.length === 0) {
      alert("No items selected to sell.");
      return;
    }

    fetch("http://localhost:5000/products/sell", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(itemsToSell),
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.updatedProducts);
        setCart({});
      });
  };

  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "15px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  };

  const buttonStyle = {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#333", marginBottom: "20px" }}>Sales</h1>
      {products.map((p) => (
        <div key={p.id} style={cardStyle}>
          <h3 style={{ margin: "0 0 10px 0" }}>{p.name}</h3>
          <p>Price: R{p.price}</p>
          <p>In Stock: {p.quantity}</p>
          <p>Sold: {p.sold || 0}</p>
          <input
            type="number"
            min="0"
            max={p.quantity}
            value={cart[p.id] || ""}
            onChange={(e) => handleQuantityChange(p.id, e.target.value)}
            placeholder="Qty"
            style={{
              width: "60px",
              marginRight: "10px",
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          />
        </div>
      ))}
      <button onClick={sellProducts} style={buttonStyle}>
        Sell Selected Items
      </button>
    </div>
  );
};

export default Sales;
