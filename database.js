// database.js
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./event_booking.db', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
    }
});

db.serialize(() => {

    // USERS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            username TEXT,
            email TEXT UNIQUE,
            password_hash TEXT
        )
    `);

    // EVENTS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY,
            name TEXT,
            date TEXT,
            location TEXT,
            totalTickets INTEGER
        )
    `);

    // BOOKINGS TABLE
    db.run(`
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY,
            user_id INTEGER,
            event_id INTEGER,
            seat_id INTEGER
        )
    `);

    // 🔧 ONE-TIME DATA FIX (VERY IMPORTANT)
    // Fix old users that were created before username was handled correctly
    db.run(`
        UPDATE users
        SET username = email
        WHERE username IS NULL OR username = ''
    `, (err) => {
        if (err) {
            console.error("Failed to normalize usernames:", err.message);
        } else {
            console.log("Usernames normalized successfully.");
        }
    });
});

module.exports = { db };
