import React from "react";
import useFetch from "../hooks/useFetch";

const Products = () => {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
  if (error) return <h2 style={{ color: "red", textAlign: "center" }}>Error: {error}</h2>;

  return (
    <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", 
        gap: "20px", 
        padding: "20px" 
      }}>
      {data &&
        data.slice(0, 12).map((product) => (
          <div 
            key={product.id} 
            style={{ 
              border: "1px solid #ccc", 
              borderRadius: "10px", 
              padding: "15px", 
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)" 
            }}
          >
            <img 
              src={product.images[0]} 
              alt={product.title} 
              style={{ 
                width: "100%", 
                height: "200px", 
                objectFit: "cover", 
                borderRadius: "8px" 
              }} 
            />
            <h3 style={{ margin: "10px 0" }}>{product.title}</h3>
            <p style={{ fontWeight: "bold" }}>Price: ${product.price}</p>
          </div>
        ))}
    </div>
  );
};

export default Products;
