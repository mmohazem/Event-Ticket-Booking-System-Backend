require("dotenv").config();
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const open = require("open").default;

const { db } = require("./database");

const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/events");
const bookingRoutes = require("./routes/bookings");
const adminBookingRoutes = require("./routes/adminBookings");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "Public")));

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminBookingRoutes);

db.get("SELECT 1", (err) => {
  if (err) console.error("Database connection failed:", err.message);
  else console.log("Database connected successfully");
});

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);

  try {
    await open(`http://localhost:${PORT}/signup.html`);
  } catch (e) {}
});
