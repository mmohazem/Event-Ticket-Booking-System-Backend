// bookingController.js
const db = require('../database.js').db;

// Create booking
const createBooking = (userId, eventId, seatId) => {
    return new Promise((resolve, reject) => {
        const query = `INSERT INTO bookings (user_id, event_id, seat_id) VALUES (?, ?, ?)`;
        db.run(query, [userId, eventId, seatId], function (err) {
            if (err) {
                reject({ message: 'Error creating booking', error: err.message });
            } else {
                resolve({ message: 'Booking created successfully', bookingId: this.lastID });
            }
        });
    });
};

// Cancel booking
const cancelBooking = (bookingId) => {
    return new Promise((resolve, reject) => {
        const query = `DELETE FROM bookings WHERE id = ?`;
        db.run(query, [bookingId], function (err) {
            if (err) {
                reject({ message: 'Error canceling booking', error: err.message });
            } else {
                resolve({ message: 'Booking canceled successfully' });
            }
        });
    });
};

// Get booking details by booking ID
const getBookingById = (bookingId) => {
    return new Promise((resolve, reject) => {
        const query = `SELECT * FROM bookings WHERE id = ?`;
        db.get(query, [bookingId], (err, row) => {
            if (err) {
                reject({ message: 'Error fetching booking', error: err.message });
            } else if (!row) {
                reject({ message: 'Booking not found' });
            } else {
                resolve(row);
            }
        });
    });
};

module.exports = { createBooking, cancelBooking, getBookingById };

