// middleware.js
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;  // Use environment variable for production

const authenticateJWT = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.status(403).json({ message: 'Token not found' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid token' });

        req.user = user;  // Attach user info to request object
        next();  // Proceed to the next middleware or route handler
    });
};

module.exports = { authenticateJWT };

