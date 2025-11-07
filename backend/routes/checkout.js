// routes/checkout.js
const express = require("express");
const router = express.Router();
const { cart } = require("../db/mockData");

router.post("/", (req, res) => {
  const { cartItems } = req.body;

  if (!cartItems || cartItems.length === 0)
    return res.status(400).json({ error: "Cart is empty" });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const receipt = {
    total,
    timestamp: new Date().toISOString(),
  };

  // clear cart after checkout
  cart.length = 0;

  res.json(receipt);
});

module.exports = router;
