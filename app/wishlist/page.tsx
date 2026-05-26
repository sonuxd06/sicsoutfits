"use client";

import { useCart } from "@/app/context/CartContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useCart();

  return (
    <div style={{ padding: "20px" }}>
      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty 😢</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {wishlist.map((product, index) => (
            <div
              key={product?.id ? String(product.id) : index}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "15px",
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                background: "#fff",
              }}
            >
              {/* IMAGE */}
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>
                {product?.img}
              </div>

              {/* NAME */}
              <h3>{product?.name}</h3>

              {/* PRICE */}
              <p style={{ color: "green", fontWeight: "bold" }}>
                ₹ {product?.price}
              </p>

              {/* REMOVE BUTTON */}
              <button
                onClick={() => removeFromWishlist(product.id)}
                style={{
                  marginTop: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                Remove ❤️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}