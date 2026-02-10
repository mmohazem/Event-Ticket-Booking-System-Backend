const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db } = require("../database");

const {
  createUser,
  getUserByEmail,
  generateToken
} = require("../controllers/authController");

const router = express.Router();

const ADMIN_EMAIL = "admin@admin";
const ADMIN_PASSWORD = "mohazemtheadmin123";
const ADMIN_USERNAME = "Admin";

// =======================
// AUTO-SEED ADMIN USER
// =======================
(function ensureAdminUserExists() {
  db.get("SELECT id FROM users WHERE email = ?", [ADMIN_EMAIL], (err, row) => {
    if (err) return;
    if (row) return;

    const hash = bcrypt.hashSync(ADMIN_PASSWORD, 10);

    db.run(
      "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
      [ADMIN_USERNAME, ADMIN_EMAIL, hash]
    );
  });
})();

// =======================
// TOKEN MIDDLEWARE
// =======================
function verifyToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "No token provided" });

  const token = header.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Invalid token format" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // decoded = { userId, role }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid" });
  }
}

// =======================
// SIGN UP
// =======================
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    if (email === ADMIN_EMAIL) {
      return res.status(403).json({ message: "This email is reserved for admin." });
    }

    const result = await createUser(username, email, password);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: "Signup failed", error: error.message });
  }
});

// =======================
// LOGIN
// =======================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await getUserByEmail(email);
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = bcrypt.compareSync(password, user.password_hash);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    // force admin role by email (since your DB has no role column)
    const role = user.email === ADMIN_EMAIL ? "admin" : "user";

    const token = generateToken(user.id, role);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        role,
        email: user.email,
        username: user.username
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Login error", error: error.message });
  }
});

// =======================
// GET ME (TOKEN REQUIRED)
// =======================
router.get("/me", verifyToken, (req, res) => {
  // payload is { userId, role }
  const userId = req.user.userId;

  db.get(
    "SELECT id, username, email FROM users WHERE id = ?",
    [userId],
    (err, user) => {
      if (err) return res.status(500).json({ message: "DB error" });
      if (!user) return res.status(404).json({ message: "User not found" });

        // force admin role by email 
      const role = user.email === ADMIN_EMAIL ? "admin" : "user";

      res.json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role
        }
      });
    }
  );
});

module.exports = router;
