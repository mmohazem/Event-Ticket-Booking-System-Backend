// adminBookings.js
const express = require('express');
const { getBookingsByEventId } = require('../controllers/bookingController');
const router = express.Router();

// ADMIN: View all bookings for a specific event
router.get('/events/:eventId/bookings', async (req, res) => {
    const { eventId } = req.params;
    try {
        const result = await getBookingsByEventId(eventId);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;