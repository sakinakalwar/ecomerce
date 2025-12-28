import React, { useState } from "react";

function Daraz() {
  const [showPayment, setShowPayment] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");

  const products = [
    {
      name: "Wireless Headphones",
      price: 129.99,
      img: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=500&auto=format&fit=crop&q=60",
    },
    {
      name: "Smart Watch",
      price: 199.99,
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      name: "Gaming Mouse",
      price: 59.99,
      img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
    },
    {
      name: "Mechanical Keyboard",
      price: 149.99,
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    },
    {
      name: "Shoes",
      price: 89.99,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
      {
      name: "Wireless Headphones",
      price: 129.99,
      img: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=500&auto=format&fit=crop&q=60",
    },
    {
      name: "Smart Watch",
      price: 199.99,
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      name: "Gaming Mouse",
      price: 59.99,
      img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
    },
    {
      name: "Mechanical Keyboard",
      price: 149.99,
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    },
    {
      name: "Shoes",
      price: 89.99,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
      {
      name: "Wireless Headphones",
      price: 129.99,
      img: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=500&auto=format&fit=crop&q=60",
    },
    {
      name: "Smart Watch",
      price: 199.99,
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      name: "Gaming Mouse",
      price: 59.99,
      img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
    },
    {
      name: "Mechanical Keyboard",
      price: 149.99,
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    },
    {
      name: "Shoes",
      price: 89.99,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];

  const handleBuy = (product) => {
    setSelectedProduct(product);
    setShowPayment(true);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      {/* 🔶 NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <h2 style={styles.logo}>DARAZ</h2>
        </div>

        <div style={styles.navCenter}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
        </div>

        <div style={styles.navRight}>
          <button style={styles.cart}>🛒 Cart</button>
          <button style={styles.user}>👤 Login</button>
        </div>
      </div>

      {/* 🔶 PRODUCTS SECTION */}
      {!showPayment && (
        <div style={styles.productsSection}>
          {filteredProducts.map((item, index) => (
            <div key={index} style={styles.card}>
              <img src={item.img} alt="" style={styles.img} />
              <h3>{item.name}</h3>
              <p style={styles.price}>${item.price}</p>
              <button style={styles.btn} onClick={() => handleBuy(item)}>
                Buy Now
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 🔶 PAYMENT MODAL */}
      {showPayment && selectedProduct && (
        <div style={styles.modalOverlay}>
          <div style={styles.payment}>
            <h2>Payment Page</h2>

            <p><b>Product:</b> {selectedProduct.name}</p>
            <p><b>Amount:</b> ${selectedProduct.price}</p>

            <input placeholder="Card Number" style={styles.input} />
            <input placeholder="Expiry Date" style={styles.input} />
            <input placeholder="CVV" style={styles.input} />

            <button
              style={styles.payBtn}
              onClick={() => alert("Payment Successful ✅")}
            >
              Pay Now
            </button>

            <button
              style={styles.back}
              onClick={() => setShowPayment(false)}
            >
              ← Back to Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    background: "#f8fafc",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 40px",
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navLeft: { flex: 1 },
  navCenter: { flex: 2, display: "flex", justifyContent: "center" },
  navRight: { flex: 1, display: "flex", justifyContent: "flex-end", gap: "15px" },
  logo: { color: "#f97316", margin: 0, fontSize: "24px", fontWeight: "bold", cursor: "pointer" },
  search: { width: "70%", padding: "8px 12px", borderRadius: "20px", border: "1px solid #ccc" },
  cart: { background: "#2563eb", color: "#fff", border: "none", padding: "8px 15px", borderRadius: "20px", cursor: "pointer" },
  user: { background: "#f97316", color: "#fff", border: "none", padding: "8px 15px", borderRadius: "20px", cursor: "pointer" },
  productsSection: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", padding: "30px", minHeight: "calc(100vh - 70px)" },
  card: { background: "#fff", padding: "15px", borderRadius: "10px", textAlign: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.1)", flex: "0 0 250px" },
  img: { width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px" },
  price: { color: "#16a34a", fontWeight: "bold" },
  btn: { background: "#2563eb", color: "#fff", border: "none", padding: "8px 14px", borderRadius: "6px", cursor: "pointer" },
  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  payment: { width: "90%", maxWidth: "400px", background: "#fff", padding: "25px", borderRadius: "10px", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" },
  input: { width: "100%", padding: "10px", margin: "8px 0", borderRadius: "6px", border: "1px solid #ccc" },
  payBtn: { width: "100%", background: "#22c55e", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", marginTop: "10px", cursor: "pointer" },
  back: { marginTop: "10px", background: "none", border: "none", color: "#2563eb", cursor: "pointer" },
};


export default Daraz;
