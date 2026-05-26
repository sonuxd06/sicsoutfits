"use client";

import { useCart } from "../context/CartContext";
import Link from "next/link";

export default function ProductCard({ product }: any) {
  const { addToCart, addToWishlist, wishlist, removeFromWishlist } =
    useCart();

  const isWishlisted = wishlist.find((p) => p.id === product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="productCard">

      {/* IMAGE */}
      <div className="imageBox">{product.img}</div>

      {/* PRODUCT NAME (CLICKABLE → DETAIL PAGE) */}
      <Link href={`/product/${product.id}`}>
        <h3 className="name" style={{ cursor: "pointer" }}>
          {product.name}
        </h3>
      </Link>

      {/* PRICE */}
      <p className="price">₹ {product.price}</p>

      {/* RATING */}
      <p className="rating">⭐ {product.rating}/5</p>

      {/* CART BUTTON */}
      <button className="cartBtn" onClick={() => addToCart(product.id)}>
        Add to Cart
      </button>

      {/* WISHLIST BUTTON */}
      <button className="wishBtn" onClick={toggleWishlist}>
        {isWishlisted ? "❤️ Remove" : "🤍 Wishlist"}
      </button>

    </div>
  );
}