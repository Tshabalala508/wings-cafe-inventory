const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const PRODUCTS_FILE = "./products.json";

// Ensure products.json exists
if (!fs.existsSync(PRODUCTS_FILE)) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify([], null, 2));
}

// Helper to read products
const readProducts = () => {
  try {
    return JSON.parse(fs.readFileSync(PRODUCTS_FILE));
  } catch (err) {
    console.error("Error reading products.json:", err);
    return [];
  }
};

// Helper to write products
const writeProducts = (products) => {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
};

// Get all products
app.get("/products", (req, res) => {
  const products = readProducts();
  res.json(products);
});

// Add a product
app.post("/products", (req, res) => {
  const products = readProducts();
  const newProduct = {
    id: Date.now(),
    ...req.body,
    sold: 0,
  };
  products.push(newProduct);
  writeProducts(products);
  res.json(newProduct);
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  let products = readProducts();
  const id = parseInt(req.params.id, 10);
  products = products.filter((p) => p.id !== id);
  writeProducts(products);
  res.json({ success: true });
});

// Sell products (update stock and sold)
app.post("/products/sell", (req, res) => {
  const cart = req.body; // array of {id, quantity}
  let products = readProducts();

  const updatedProducts = products.map((p) => {
    const item = cart.find((c) => c.id === p.id);
    if (item) {
      const newQty = Math.max(0, p.quantity - item.quantity);
      return {
        ...p,
        quantity: newQty,
        sold: (p.sold || 0) + (p.quantity - newQty),
      };
    }
    return p;
  });

  writeProducts(updatedProducts);
  res.json({ success: true, updatedProducts });
});

// Reports route
app.get("/reports", (req, res) => {
  const products = readProducts();
  const totalSales = products.reduce((sum, p) => sum + (p.sold || 0), 0);
  const totalProfit = products.reduce(
    (sum, p) => sum + ((p.sold || 0) * ((p.price || 0) - (p.cost || 0))),
    0
  );

  let mostFrequent = { name: "N/A", sold: 0 };
  products.forEach((p) => {
    if ((p.sold || 0) > mostFrequent.sold) {
      mostFrequent = p;
    }
  });

  res.json({
    totalSales,
    totalProfit,
    mostFrequent: mostFrequent.name,
    transactions: products,
  });
});

app.listen(5000, () => console.log("✅ Backend running on port 5000"));
