// routes/products.js
const express = require("express");
const router = express.Router();
const { products } = require("../db/mockData");

router.get("/", (req, res) => {
  res.json(products);
});

module.exports = router;
