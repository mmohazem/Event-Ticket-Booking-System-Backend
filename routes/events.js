// events.js
const express = require('express');
const { getAllEvents, getEventById, createEvent } = require('../controllers/eventController');
const router = express.Router();

// Get all events
router.get('/', async (req, res) => {
    try {
        const events = await getAllEvents();
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Get event by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const event = await getEventById(id);
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Create new event
router.post('/', async (req, res) => {
    const { name, date, location, totalTickets } = req.body;
    try {
        const result = await createEvent(name, date, location, totalTickets);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;
