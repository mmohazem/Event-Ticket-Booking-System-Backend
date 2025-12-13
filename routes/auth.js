const express = require('express');
const bcrypt = require('bcryptjs');
const { createUser, getUserByEmail, generateToken } = require('../controllers/authController');
const router = express.Router();

// =======================
// SIGN UP
// =======================
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);

    try {
        const result = await createUser(username, email, hashedPassword);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error during signup', error: error.message });
    }
});

// =======================
// LOGIN
// =======================
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials: User not found' });
        }

        if (!bcrypt.compareSync(password, user.password_hash)) {
            return res.status(400).json({ message: 'Invalid credentials: Incorrect password' });
        }

        const token = generateToken(user.id, user.role);

        // ✅ SMALL CHANGE ONLY (message + token)
        res.status(200).json({
            message: 'Login successful',
            token: token
        });

    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
});

module.exports = router;
