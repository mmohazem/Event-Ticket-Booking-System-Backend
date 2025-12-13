// eventController.js
const db = require('../database.js').db;

// Get all events (WITH success message)
const getAllEvents = () => {
    return new Promise((resolve, reject) => {
        const query = `SELECT * FROM events`;
        db.all(query, [], (err, rows) => {
            if (err) {
                reject({ message: 'Error fetching events', error: err.message });
            } else {
                resolve({
                    message: 'Events retrieved successfully',
                    events: rows
                });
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
                resolve({
                    message: 'Event created successfully',
                    eventId: this.lastID
                });
            }
        });
    });
};

// ✅ ADMIN: Update event
const updateEvent = (id, name, date, location, totalTickets) => {
    return new Promise((resolve, reject) => {
        const query = `
            UPDATE events
            SET name = ?, date = ?, location = ?, totalTickets = ?
            WHERE id = ?
        `;
        db.run(query, [name, date, location, totalTickets, id], function (err) {
            if (err) {
                reject({ message: 'Error updating event', error: err.message });
            } else {
                resolve({ message: 'Event updated successfully' });
            }
        });
    });
};

// ✅ ADMIN: Delete event
const deleteEvent = (id) => {
    return new Promise((resolve, reject) => {
        const query = `DELETE FROM events WHERE id = ?`;
        db.run(query, [id], function (err) {
            if (err) {
                reject({ message: 'Error deleting event', error: err.message });
            } else {
                resolve({ message: 'Event deleted successfully' });
            }
        });
    });
};

module.exports = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,   
    deleteEvent    
};

