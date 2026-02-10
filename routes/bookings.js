const express = require("express");
const jwt = require("jsonwebtoken");
const { db } = require("../database");
const { createBooking, getBookingReceipt } = require("../controllers/bookingController");

const router = express.Router();

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

router.post("/", async (req, res) => {
  const { userId, eventId } = req.body;
  if (!userId || !eventId) return res.status(400).json({ message: "Missing data" });

  try {
    const result = await createBooking(userId, eventId);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/receipt/:bookingId", async (req, res) => {
  try {
    const receipt = await getBookingReceipt(req.params.bookingId);
    res.status(200).json(receipt);
  } catch (err) {
    res.status(404).json(err);
  }
});

router.get("/my", requireAuth, (req, res) => {
  const userId = req.user.userId;

  const sql = `
    SELECT
      b.id AS bookingId,
      e.name AS name,
      e.date AS date,
      e.location AS location
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE b.user_id = ?
    ORDER BY b.id DESC
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(rows);
  });
});

router.delete("/:bookingId", requireAuth, (req, res) => {
  const bookingId = req.params.bookingId;
  const userId = req.user.userId;

  db.run(
    "DELETE FROM bookings WHERE id = ? AND user_id = ?",
    [bookingId, userId],
    function (err) {
      if (err) return res.status(500).json({ message: "Database error" });
      if (this.changes === 0) return res.status(404).json({ message: "Booking not found" });
      res.status(200).json({ message: "Booking cancelled" });
    }
  );
});

module.exports = router;
