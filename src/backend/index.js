const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON body

// index.js (top of the file, before routes)
let products = [
  { id: 1, name: "HP 15s", price: 60000, image:"/images/laptop.webp", category: "Laptop" },
  { id: 2, name: "Lenovo Legion 5", price: 80000, image:"/images/laptop2.webp", category: "Laptop" },
  { id: 3, name: "Sony CH720N", price: 9000, image:"/images/headphones.jpg", category: "Headphones" },
  { id: 4, name: "JBL Tune 720BT", price: 5000, image:"/images/headphones2.jpg", category: "Headphones" },
  { id: 5, name: "Apple Iphone 16 Pro", price: 100000, image:"/images/phone.jpg", category: "Phone" },
  { id: 6, name: "Samsung S25 Ultra", price: 120000, image:"/images/phone2.webp", category: "Phone" },
  { id: 7, name: "Zebronics K25", price: 1000, image:"/images/keyboard.webp", category: "Keyboard" },
  { id: 8, name: "Logitech G Pro X 2", price: 7000, image:"/images/keyboard2.avif", category: "Keyboard" },
  { id: 9, name: "Titan Zeal", price: 5000, image:"/images/smartwatch.webp", category: "Smartwatch" },
  { id: 10, name: "Redmi Watch 3", price: 5000, image:"/images/smartwatch2.jpg", category: "Smartwatch" },
  { id: 11, name: "Lenovo Tab K10", price: 20000, image:"/images/tablet.jpeg", category: "Tablet" },
  { id: 12, name: "Xiaomi Pad 7", price: 25000, image:"/images/tablet2.jpg", category: "Tablet" },
  { id: 13, name: "Canon EOS 1500D", price: 30000 , image:"/images/camera.webp", category: "Camera" },
  { id: 14, name: "Nikon D7500", price: 70000 , image:"/images/camera2.webp", category: "Camera" },
  { id: 15, name: "Apple Beats Pill", price: 17000, image:"/images/bluetoothspeaker.jpg", category: "Speaker" },
  { id: 16, name: "JBL Partybox 710", price: 60000, image:"/images/bluetoothspeaker2.webp", category: "Speaker" },
  { id: 17, name: "Dell P2225H", price: 12000, image:"/images/monitor.jpg", category: "Monitor" },
  { id: 18, name: "LG 24GS50F", price: 15000, image:"/images/monitor2.avif", category: "Monitor" },
  { id: 19, name: "PS5", price: 45000, image:"/images/gamingconsole.jpg", category: "Console" },
  { id: 20, name: "Xbox Series X", price: 55000, image:"/images/gamingconsole2.jpg", category: "Console" },
];

// ---------------- Routes ---------------- //

// Root route
app.get("/", (req, res) => {
  res.send("Backend Server is running");
});

// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET single product by ID
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);  // ensure base 10 parsing
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// POST a new product
app.post("/products", (req, res) => {
  const { name, price, image, category } = req.body;

  if (!name || !price || !image || !category) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1, // safer ID increment
    name,
    price,
    image,
    category,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /products/:id - Update a product by ID
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, image, category } = req.body;

  // Update only provided fields
  if (name) product.name = name;
  if (price) product.price = price;
  if (image) product.image = image;
  if (category) product.category = category;

  res.json(product);
});

// DELETE /products/:id - Remove a product by ID
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(index, 1); 
  res.json({ message: "Product deleted", product: deletedProduct[0] });
});

// ---------------- Start Server ---------------- //
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});