// routes/cart.js
const express = require("express");
const router = express.Router();
const { products, cart } = require("../db/mockData");

// GET /api/cart -> get cart items + total
router.get("/", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.json({ items: cart, total });
});

// POST /api/cart -> add item
router.post("/", (req, res) => {
  const { productId, qty } = req.body;
  const product = products.find((p) => p.id === productId);

  if (!product) return res.status(404).json({ error: "Product not found" });

  const existing = cart.find((i) => i.productId === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: Date.now(), productId, name: product.name, price: product.price, qty });

  res.json(cart);
});

// DELETE /api/cart/:id -> remove item
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cart.findIndex((i) => i.id === id);
  if (index === -1) return res.status(404).json({ error: "Item not found" });
  cart.splice(index, 1);
  res.json({ message: "Item removed", cart });
});

module.exports = router;
