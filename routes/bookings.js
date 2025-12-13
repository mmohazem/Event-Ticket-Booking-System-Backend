    // routes/bookings.js
    const express = require("express");
    const {
        createBooking,
        getBookingReceipt
    } = require("../controllers/bookingController");

    const router = express.Router();

    // ----------------------------
    // Create booking
    // ----------------------------
    router.post("/", async (req, res) => {
        const { userId, eventId } = req.body;

        if (!userId || !eventId) {
            return res.status(400).json({ message: "Missing data" });
        }

        try {
            const result = await createBooking(userId, eventId);
            res.status(201).json(result);
        } catch (error) {
            res.status(500).json(error);
        }
    });

    // ----------------------------
    // Booking receipt
    // ----------------------------
    router.get("/receipt/:bookingId", async (req, res) => {
        try {
            const receipt = await getBookingReceipt(req.params.bookingId);
            res.status(200).json(receipt);
        } catch (error) {
            res.status(404).json(error);
        }
    });

    module.exports = router;
