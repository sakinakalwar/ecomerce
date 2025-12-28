import React from "react";
import Cancel from "./Cancel";
import { useNavigate, useNavigation } from "react-router";

function Product() {
  const navigate = useNavigate()
  const products = [
    {
      name: "Wireless Headphones",
      img: "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
      price: 129.99,
    },
    {
      name: "Smart Watch",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      price: 199.99,
    },
    {
      name: "Gaming Mouse",
      img: "https://www.shutterstock.com/image-photo/traveler-woman-arms-raised-triumph-260nw-2457990309.jpg",
      price: 59.99,
    },
    {
      name: "Mechanical Keyboard",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
      price: 149.99,
    },
    {
      name: "Bluetooth Speaker",
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      price: 89.99,
    },
    {
      name: "4K Action Camera",
      img: "https://cdn.pixabay.com/photo/2019/06/26/09/52/shit-image-4300034_640.jpg",
      price: 249.99,
    },
    {
      name: "Bluetooth Speaker",
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      price: 89.99,
    },
    {
      name: "4K Action Camera",
      img: "https://cdn.pixabay.com/photo/2019/06/26/09/52/shit-image-4300034_640.jpg",
      price: 249.99,
    },
     {
      name: "Bluetooth Speaker",
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      price: 89.99,
    },
    {
      name: "Bluetooth Speaker",
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      price: 89.99,
    },
    {
      name: "4K Action Camera",
      img: "https://cdn.pixabay.com/photo/2019/06/26/09/52/shit-image-4300034_640.jpg",
      price: 249.99,
    },
     {
      name: "Bluetooth Speaker",
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      price: 89.99,
    },
  ];

  const handleCheckout = () => {
    // alert("Checkout clicked!");
    navigate("/success")
  };

  return (
    <div style={styles.container}>
      {products.map((product, index) => (
        <div key={index} style={styles.card}>
          <img src={product.img} alt={product.name} style={styles.image} />
          <h2>{product.name}</h2>
          <h3>${product.price}</h3>
          <button style={styles.btn} onClick={handleCheckout}>
            Buy Now
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "20px",
    flexWrap: "wrap",
    gap: "20px",
  },
  card: {
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
    borderRadius: "20px",
    padding: "30px",
    textAlign: "center",
    color: "#fff",
    width: "300px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
  },
  image: {
    width: "100%",
    borderRadius: "15px",
    marginBottom: "15px",
  },
  btn: {
    marginTop: "20px",
    padding: "12px 20px",
    borderRadius: "12px",
    background: "#22c55e",
    border: "none",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s ease",
  },
};

export default Product;
