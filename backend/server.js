// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Sample product data
const products = [
  { id: 1, name: "Laptop", price: 70000 },
  { id: 2, name: "Smartphone", price: 30000 },
  { id: 3, name: "Headphones", price: 2000 },
];

// API endpoint
app.get("/api/products", (req, res) => {
  res.json(products);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
