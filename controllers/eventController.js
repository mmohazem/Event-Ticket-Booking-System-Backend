// eventController.js
const db = require('../database.js').db;

// Get all events
const getAllEvents = () => {
    return new Promise((resolve, reject) => {
        const query = `SELECT * FROM events`;
        db.all(query, [], (err, rows) => {
            if (err) {
                reject({ message: 'Error fetching events', error: err.message });
            } else {
                resolve(rows);
            }
        });
    });
};

// Get event by ID
const getEventById = (id) => {
    return new Promise((resolve, reject) => {
        const query = `SELECT * FROM events WHERE id = ?`;
        db.get(query, [id], (err, row) => {
            if (err) {
                reject({ message: 'Error fetching event', error: err.message });
            } else if (!row) {
                reject({ message: 'Event not found' });
            } else {
                resolve(row);
            }
        });
    });
};

// Create new event
const createEvent = (name, date, location, totalTickets) => {
    return new Promise((resolve, reject) => {
        const query = `INSERT INTO events (name, date, location, totalTickets) VALUES (?, ?, ?, ?)`;
        db.run(query, [name, date, location, totalTickets], function (err) {
            if (err) {
                reject({ message: 'Error creating event', error: err.message });
            } else {
                resolve({ message: 'Event created successfully', eventId: this.lastID });
            }
        });
    });
};

module.exports = { getAllEvents, getEventById, createEvent };

