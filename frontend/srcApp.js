// frontend/src/App.js
import React from "react";
import ProductList from "./ProductList";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", margin: "20px" }}>
      <h1>React + Express Integration</h1>
      <ProductList />
    </div>
  );
}

export default App;
