import React, { useState } from "react";
import ProductCard from "../components/ProductCard";

function Products({ addToCart }) {
  const products = [
    { id: 1, name: "HP 15s", price: 60000, image:"laptop.webp", category: "Laptop" },
    { id: 2, name: "Lenovo Legion 5", price: 80000, image:"laptop2.webp", category: "Laptop" },
    { id: 3, name: "Sony CH720N", price: 9000, image:"headphones.jpg", category: "Headphones" },
    { id: 4, name: "JBL Tune 720BT", price: 5000, image:"headphones2.jpg", category: "Headphones" },
    { id: 5, name: "Apple Iphone 16 Pro", price: 100000, image:"phone.jpg", category: "Phone" },
    { id: 6, name: "Samsung S25 Ultra", price: 120000, image:"phone2.webp", category: "Phone" },
    { id: 7, name: "Zebronics K25", price: 1000, image:"keyboard.webp", category: "Keyboard" },
    { id: 8, name: "Logitech G Pro X 2", price: 7000, image:"keyboard2.avif", category: "Keyboard" },
    { id: 9, name: "Titan Zeal", price: 5000, image:"smartwatch.webp", category: "Smartwatch" },
    { id: 10, name: "Redmi Watch 3", price: 5000, image:"smartwatch2.jpg", category: "Smartwatch" },
    { id: 11, name: "Lenovo Tab K10", price: 20000, image:"tablet.jpeg", category: "Tablet" },
    { id: 12, name: "Xiaomi Pad 7", price: 25000, image:"tablet2.jpg", category: "Tablet" },
    { id: 13, name: "Canon EOS 1500D", price: 30000 , image:"camera.webp", category: "Camera" },
    { id: 14, name: "Nikon D7500", price: 70000 , image:"camera2.webp", category: "Camera" },
    { id: 15, name: "Apple Beats Pill", price: 17000, image:"bluetoothspeaker.jpg", category: "Speaker" },
    { id: 16, name: "JBL Partybox 710", price: 60000, image:"bluetoothspeaker2.webp", category: "Speaker" },
    { id: 17, name: "Dell P2225H", price: 12000, image:"monitor.jpg", category: "Monitor" },
    { id: 18, name: "LG 24GS50F", price: 15000, image:"monitor2.avif", category: "Monitor" },
    { id: 19, name: "PS5", price: 45000, image:"gamingconsole.jpg", category: "Console" },
    { id: 20, name: "Xbox Series X", price: 55000, image:"gamingconsole2.jpg", category: "Console" },
  ];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const categories = [...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "" || p.category === filter)
  );

  return (
    <div className="page">
      <h2>All Products</h2>
      <input className="inputbox"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map((c, i) => (
          <option key={i} value={c}>{c}</option>
        ))}
      </select>
      <div className="grid">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Products;
