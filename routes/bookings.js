// bookings.js
const express = require('express');
const {
    createBooking,
    cancelBooking,
    getBookingById,
    getAllBookings   // ✅ ADD THIS
} = require('../controllers/bookingController');

const router = express.Router();

// ✅ Get ALL bookings
router.get('/', async (req, res) => {
    try {
        const bookings = await getAllBookings();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Create booking
router.post('/', async (req, res) => {
    const { userId, eventId, seatId } = req.body;
    try {
        const result = await createBooking(userId, eventId, seatId);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Get booking by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const booking = await getBookingById(id);
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Cancel booking
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await cancelBooking(id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;
