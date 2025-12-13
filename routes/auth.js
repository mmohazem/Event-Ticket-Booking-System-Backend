const express = require("express");
const bcrypt = require("bcryptjs");
const {
  createUser,
  getUserByEmail,
  generateToken
} = require("../controllers/authController");

const router = express.Router();

// =======================
// SIGN UP
// =======================
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  try {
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

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = bcrypt.compareSync(password, user.password_hash);
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user.id, user.role);

    // ✅ IMPORTANT: SEND USER OBJECT
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        role: user.role,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Login error", error: error.message });
  }
});

module.exports = router;
