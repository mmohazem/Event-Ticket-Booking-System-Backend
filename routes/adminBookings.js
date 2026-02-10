const express = require("express");
const jwt = require("jsonwebtoken");
const { db } = require("../database");

const router = express.Router();

const ADMIN_EMAIL = "admin@admin";

// --------------------
// verify token
// --------------------
function verifyToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "No token provided" });

  const token = header.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Invalid token format" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { userId, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid" });
  }
}

// --------------------
// admin check (by email)
// --------------------
function verifyAdmin(req, res, next) {
  const userId = req.user.userId;

  db.get("SELECT email FROM users WHERE id = ?", [userId], (err, row) => {
    if (err) return res.status(500).json({ message: "DB error" });
    if (!row) return res.status(401).json({ message: "User not found" });

    if (row.email !== ADMIN_EMAIL) {
      return res.status(403).json({ message: "Admin access only." });
    }

    next();
  });
}

// =======================
// GET BOOKINGS BY EVENT (ADMIN ONLY)
// =======================
router.get("/events/:eventId/bookings", verifyToken, verifyAdmin, (req, res) => {
  const eventId = req.params.eventId;

  const sql = `
    SELECT
      b.id AS id,
      b.user_id AS user_id,
      u.username AS username
    FROM bookings b
    JOIN users u ON b.user_id = u.id
    WHERE b.event_id = ?
    ORDER BY b.id DESC
  `;

  db.all(sql, [eventId], (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error", error: err.message });
    res.json({ bookings: rows });
  });
});

module.exports = router;
