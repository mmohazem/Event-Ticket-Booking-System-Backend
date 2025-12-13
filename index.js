
const express = require('express');
const app = express();

app.use(express.json());


const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const bookingRoutes = require('./routes/bookings');
const adminBookingRoutes = require('./routes/adminBookings'); // ✅ ADD THIS


app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminBookingRoutes); // ✅ ADD THIS

module.exports = app;
