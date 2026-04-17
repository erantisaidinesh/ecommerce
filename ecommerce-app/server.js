const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const SECRET = "mysecretkey";

let users = [];
let cart = [];

// Register
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.send("User registered");
});

// Login → returns JWT
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });

  res.json({ token });
});

// Middleware → verify token
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Add to cart (protected)
app.post("/cart", authenticateToken, (req, res) => {
  cart.push({ user: req.user.username, item: req.body.item });
  res.send("Item added");
});


// Get cart (protected)
app.get("/cart", authenticateToken, (req, res) => {
  const userCart = cart.filter(c => c.user === req.user.username);
  res.json(userCart);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));