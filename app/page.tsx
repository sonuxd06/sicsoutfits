"use client";

import { useState } from "react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

export default function Home() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const products = [
    { id: 1, name: "iPhone 15", price: 120000, img: "📱", rating: 5 },
    { id: 2, name: "MacBook", price: 180000, img: "💻", rating: 5 },
    { id: 3, name: "Headphones", price: 3000, img: "🎧", rating: 4 },
    { id: 4, name: "Shoes", price: 5000, img: "👟", rating: 4 },
    { id: 5, name: "Camera", price: 60000, img: "📷", rating: 5 },
    { id: 6, name: "Watch", price: 40000, img: "⌚", rating: 5 },
    { id: 7, name: "Speaker", price: 2500, img: "🔊", rating: 4 },
    { id: 8, name: "Gaming Mouse", price: 1500, img: "🖱️", rating: 4 },
  ];

  // SEARCH FILTER
  let filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // SORTING
  if (sort === "low-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="page">

      <Navbar />

      {/* HERO */}
      <div className="hero">
        🔥 Welcome to SicsOutfits 🔥
      </div>

      {/* SEARCH + SORT */}
      <div className="topControls">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchInput"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="sortSelect"
        >
          <option value="">Sort By</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

      </div>

      {/* TITLE */}
      <h2 className="title">Trending Products</h2>

      {/* PRODUCTS GRID FIXED */}
      <div className="grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>
            No products found 😢
          </p>
        )}

      </div>

      <Footer />

    </div>
  );
}