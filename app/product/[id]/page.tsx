"use client";

import { useParams } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

export default function ProductPage() {
  const { id } = useParams();

  const { addToCart, addToWishlist, wishlist, removeFromWishlist } =
    useCart();

  const products = [
    { id: 1, name: "iPhone 15", price: 120000, img: "📱", rating: 5 },
    { id: 2, name: "MacBook", price: 180000, img: "💻", rating: 5 },
    { id: 3, name: "Headphones", price: 3000, img: "🎧", rating: 4 },
    { id: 4, name: "Shoes", price: 5000, img: "👟", rating: 4 },
  ];

  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return <h2 style={{ padding: "20px" }}>Product not found 😢</h2>;
  }

  const isWishlisted = wishlist.find((p) => p.id === product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>

      {/* IMAGE */}
      <div style={{ fontSize: "90px", textAlign: "center" }}>
        {product.img}
      </div>

      {/* NAME */}
      <h1 style={{ textAlign: "center" }}>{product.name}</h1>

      {/* PRICE */}
      <p style={{ textAlign: "center", fontSize: "22px", color: "green" }}>
        ₹ {product.price}
      </p>

      {/* RATING */}
      <p style={{ textAlign: "center" }}>
        ⭐ {product.rating}/5
      </p>

      {/* BUTTONS */}
      <div
        style={{
          marginTop: "25px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {/* ADD TO CART */}
        <button
          onClick={() => addToCart(product.id)}
          style={{
            padding: "12px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🛒 Add to Cart
        </button>

        {/* WISHLIST */}
        <button
          onClick={toggleWishlist}
          style={{
            padding: "12px",
            background: isWishlisted ? "red" : "white",
            color: isWishlisted ? "white" : "red",
            border: "1px solid red",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {isWishlisted ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
        </button>
      </div>

    </div>
  );
}