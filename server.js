// server.js
const app = require(__dirname + '/index');  // Use absolute path to ensure it's resolving correctly
console.log('Test success!');  // Check if this prints

const db = require('./database.js').db;  // Import the database connection
const PORT = process.env.PORT || 3000;  // Set the port (default to 3000)

// Test database connection
db.get("SELECT 1", (err, row) => {
    if (err) {
        console.error("Error connecting to the database:", err.message);
    } else {
        console.log("Database is connected!");
    }
});

// Global error handler for catching unexpected errors
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

