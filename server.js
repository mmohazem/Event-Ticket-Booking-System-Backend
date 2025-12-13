// server.js
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");

const app = require(__dirname + "/index");
const db = require("./database.js").db;

const PORT = process.env.PORT || 3000;

// --------------------
// Middleware
// --------------------
app.use(express.json());
app.use(cookieParser());

// Serve frontend files
app.use(express.static(path.join(__dirname, "Public")));

// --------------------
// Database test
// --------------------
db.get("SELECT 1", (err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("Database connected successfully");
  }
});

// --------------------
// Global error handler
// --------------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong",
    error: err.message
  });
});

// --------------------
// Start server
// --------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
