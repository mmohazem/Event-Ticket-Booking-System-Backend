const express = require("express");
const { getBookingsByEventId } = require("../controllers/bookingController");

const router = express.Router();

router.get("/events/:eventId/bookings", async (req, res) => {
    try {
        const result = await getBookingsByEventId(req.params.eventId);
        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
