// authController.js
require('dotenv').config(); // Make sure environment variables are loaded from .env file
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database.js').db;

// Create User
const createUser = (username, email, hashedPassword) => {
    return new Promise((resolve, reject) => {
        const query = `INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)`;
        db.run(query, [username, email, hashedPassword], function (err) {
            if (err) {
                reject({ message: 'Error creating user', error: err.message });
            } else {
                resolve({ message: 'User created successfully', userId: this.lastID });
            }
        });
    });
};

// Get User by email
const getUserByEmail = (email) => {
    return new Promise((resolve, reject) => {
        const query = `SELECT * FROM users WHERE email = ?`;
        db.get(query, [email], (err, user) => {
            if (err) {
                reject({ message: 'Error fetching user', error: err.message });
            } else if (!user) {
                reject({ message: 'User not found' });
            } else {
                resolve(user);
            }
        });
    });
};

// Compare password hash
const comparePassword = (password, hashedPassword) => {
    return bcrypt.compareSync(password, hashedPassword);
};

// Generate JWT token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN // Ensure JWT_EXPIRES_IN is set in .env
    });
};

// Export functions for use in auth.js
module.exports = { createUser, getUserByEmail, comparePassword, generateToken };
