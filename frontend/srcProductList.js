// frontend/src/ProductList.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("❌ Failed to fetch data. Please check backend connection.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2>🛍 Product List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((product) => (
          <li
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px 20px",
              marginBottom: "10px",
              width: "250px",
              textAlign: "left",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <strong>{product.name}</strong> — ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
