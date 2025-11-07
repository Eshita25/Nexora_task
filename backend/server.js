// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/carts");
const checkoutRoutes = require("./routes/checkout");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);

app.get("/", (req, res) => res.send("Mock E-Com Backend Running ✅"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
