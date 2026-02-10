require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../database.js").db;

// --------------------
// Create user
// --------------------
const createUser = (username, email, password) => {
  return new Promise((resolve, reject) => {
    const hashedPassword = bcrypt.hashSync(password, 10);

    const query =
      "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)";

    db.run(query, [username, email, hashedPassword], function (err) {
      if (err) {
        reject({ message: "Error creating user", error: err.message });
      } else {
        resolve({ message: "User created successfully", userId: this.lastID });
      }
    });
  });
};

// --------------------
// Get user by email
// --------------------
const getUserByEmail = (email) => {
  return new Promise((resolve, reject) => {
    const query = "SELECT * FROM users WHERE email = ?";
    db.get(query, [email], (err, user) => {
      if (err) {
        reject({ message: "Error fetching user", error: err.message });
      } else {
        resolve(user || null);
      }
    });
  });
};

// --------------------
// Generate JWT (payload = { userId, role })
// --------------------
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId: userId, role: role || "user" },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

module.exports = {
  createUser,
  getUserByEmail,
  generateToken
};
