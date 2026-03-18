const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "reddyy", // mee password pettu
  database: "ecommerce"
});

db.connect(err => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected ✅");
  }
});


// 🔍 SEARCH
app.get("/search", (req, res) => {
  const q = req.query.q;

  db.query("SELECT * FROM products WHERE name LIKE ?", [`%${q}%`], (err, result) => {
    res.json(result);
  });
});


// 📦 PRODUCT DETAILS
app.get("/product/:id", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM products WHERE id = ?", [id], (err, result) => {
    res.json(result[0]);
  });
});


// 💳 PAYMENT
app.post("/payment", (req, res) => {
  res.json({ message: "Payment Successful ✅" });
});


app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});