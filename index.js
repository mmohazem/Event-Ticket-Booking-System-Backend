// index.js
const express = require('express');
const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const bookingRoutes = require('./routes/bookings');

// Use routes
app.use('/api/auth', authRoutes);   // Authentication routes
app.use('/api/events', eventRoutes); // Event-related routes
app.use('/api/bookings', bookingRoutes); // Booking-related routes

module.exports = app;  // Export the app for use in server.js

