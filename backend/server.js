const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server running ✅");
});

// Login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Dummy login (test)
  if (email === "test@gmail.com" && password === "1234") {
    res.json({ message: "Login success" });
  } else {
    res.json({ message: "Invalid" });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});