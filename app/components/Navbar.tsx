"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: "15px 25px",
        borderBottom: "1px solid #eee",
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "20px" }}>🛍️ MyShop</h2>

      <div style={{ display: "flex", gap: "20px", marginLeft: "40px" }}>
        <Link href="/">Home</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/wishlist">Wishlist</Link>
      </div>

      <div style={{ marginLeft: "auto" }}>
        {user ? (
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span>👤 {user.name}</span>

            <button
              onClick={logout}
              style={{
                background: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
<Link href="/checkout">💳 Checkout</Link>