import React from "react";
import Products from "./components/Products";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px", color: "#333" }}>
        Products List
      </h1>
      <Products />
    </div>
  );
}

export default App;
