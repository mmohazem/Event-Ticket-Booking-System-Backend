// auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const { createUser, getUserByEmail, comparePassword, generateToken } = require('../controllers/authController');
const router = express.Router();

// Sign up route
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);

    try {
        const result = await createUser(username, email, hashedPassword);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Login route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await getUserByEmail(email);
        const isMatch = await comparePassword(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = generateToken(user.id, user.role);
        res.status(200).json({ token });
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;
