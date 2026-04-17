const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let users = [];
let cart = [];

// Register
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.send("User registered");
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) res.json({ success: true });
  else res.json({ success: false });
});

// Add to cart (with quantity)
app.post("/cart", authenticateToken, (req, res) => {
  const { item } = req.body;

  let existing = cart.find(c => c.user === req.user.username && c.item === item);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ user: req.user.username, item, qty: 1 });
  }

  res.send("Item added");
});

// Update quantity
app.post("/cart/update", authenticateToken, (req, res) => {
  const { item, action } = req.body;

  let product = cart.find(c => c.user === req.user.username && c.item === item);

  if (!product) return res.sendStatus(404);

  if (action === "inc") product.qty++;
  if (action === "dec") product.qty--;

  if (product.qty <= 0) {
    cart = cart.filter(c => !(c.user === req.user.username && c.item === item));
  }

  res.send("Updated");
});

// Get cart
app.get("/cart", authenticateToken, (req, res) => {
  const userCart = cart.filter(c => c.user === req.user.username);
  res.json(userCart);
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));