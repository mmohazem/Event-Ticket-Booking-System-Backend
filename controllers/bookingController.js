// controllers/bookingController.js
const db = require("../database.js").db;

// ----------------------------
// Create booking
// ----------------------------
const createBooking = (userId, eventId) => {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO bookings (user_id, event_id)
            VALUES (?, ?)
        `;

        db.run(query, [userId, eventId], function (err) {
            if (err) {
                reject({ message: "Booking failed", error: err.message });
            } else {
                resolve({
                    message: "Booking successful",
                    bookingId: this.lastID
                });
            }
        });
    });
};

// ----------------------------
// Get booking receipt by ID
// ----------------------------
const getBookingReceipt = (bookingId) => {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                bookings.id AS bookingId,
                events.name,
                events.location,
                events.date
            FROM bookings
            JOIN events ON bookings.event_id = events.id
            WHERE bookings.id = ?
        `;

        db.get(query, [bookingId], (err, row) => {
            if (err) reject({ message: "Failed to fetch receipt" });
            else if (!row) reject({ message: "Booking not found" });
            else resolve(row);
        });
    });
};

// ----------------------------
// ADMIN: Get bookings for event
// ----------------------------
const getBookingsByEventId = (eventId) => {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                bookings.id,
                bookings.user_id,
                events.name AS event_name
            FROM bookings
            JOIN events ON bookings.event_id = events.id
            WHERE bookings.event_id = ?
        `;

        db.all(query, [eventId], (err, rows) => {
            if (err) reject({ message: "Failed to fetch bookings" });
            else resolve({ bookings: rows });
        });
    });
};

module.exports = {
    createBooking,
    getBookingReceipt,
    getBookingsByEventId
};