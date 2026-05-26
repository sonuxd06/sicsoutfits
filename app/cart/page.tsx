"use client";

import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const products = [
    { id: 1, name: "iPhone 15 Pro Max", price: 134999, img: "📱" },
    { id: 2, name: "MacBook Pro M2", price: 199999, img: "💻" },
    { id: 3, name: "Sony Headphones", price: 2499, img: "🎧" },
    { id: 4, name: "Nike Sneakers", price: 4999, img: "👟" },
    { id: 5, name: "Apple Watch", price: 39999, img: "⌚" },
    { id: 6, name: "Canon DSLR", price: 55999, img: "📷" },
  ];

  const cartProducts = cart
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const total = cartProducts.reduce((sum, p: any) => sum + p.price, 0);

  return (
    <div style={{ background: "#0f1111", minHeight: "100vh", color: "white", padding: "20px" }}>
      
      <h1 style={{ color: "#ff9900" }}>🛒 SicsOutfits Cart</h1>

      {/* EMPTY STATE */}
      {cart.length === 0 ? (
        <p style={{ marginTop: "20px", color: "#aaa" }}>
          💤 Your cart is empty
        </p>
      ) : (
        <>
          {cartProducts.map((p: any) => (
            <div
              key={p.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                background: "#1a1f2b",
                padding: "15px",
                marginTop: "10px",
                borderRadius: "10px",
              }}
            >
              <div>
                <h3>{p.img} {p.name}</h3>
                <p>₹ {p.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(p.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h2 style={{ marginTop: "20px", color: "#00ff99" }}>
            Total: ₹ {total}
          </h2>

          <button
            onClick={clearCart}
            style={{
              marginTop: "10px",
              background: "#ff9900",
              padding: "10px",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer",
              borderRadius: "10px",
            }}
          >
            Clear Cart 🧹
          </button>
        </>
      )}
    </div>
  );
}