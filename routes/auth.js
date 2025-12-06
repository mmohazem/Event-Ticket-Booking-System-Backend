const express = require('express');
const bcrypt = require('bcryptjs');
const { createUser, getUserByEmail, comparePassword, generateToken } = require('../controllers/authController');
const router = express.Router();

// Sign up route
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);

    try {
        console.log("Received signup data:", { username, email, password }); // Debugging log
        const result = await createUser(username, email, hashedPassword);
        res.status(201).json(result);
    } catch (error) {
        console.error("Error during signup:", error); // Log error during signup
        res.status(500).json({ message: 'Error during signup', error: error.message });
    }
});

// Login route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        console.log("Received login data:", { email, password }); // Debugging log
        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials: User not found' });
        }

        // Compare password with the stored hash
        if (!bcrypt.compareSync(password, user.password_hash)) {
            return res.status(400).json({ message: 'Invalid credentials: Incorrect password' });
        }

        const token = generateToken(user.id, user.role);
        res.status(200).json({ token });
    } catch (error) {
        console.error("Error during login:", error); // Log error during login
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
});

module.exports = router;
