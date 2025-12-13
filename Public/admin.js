const token = localStorage.getItem("token");

if (!token) {
    alert("Not logged in");
    window.location.href = "login.html";
}

// Load events on page load
document.addEventListener("DOMContentLoaded", loadEvents);

function loadEvents() {
    fetch("/api/events")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("events");
            container.innerHTML = "";

            data.events.forEach(event => {
                const div = document.createElement("div");
                div.innerHTML = `
                    <strong>${event.name}</strong> (${event.location})<br>
                    <button onclick="viewBookings(${event.id})">View Bookings</button>
                    <button onclick="deleteEvent(${event.id})">Delete</button>
                    <hr>
                `;
                container.appendChild(div);
            });
        });
}

function viewBookings(eventId) {
    fetch(`/api/admin/events/${eventId}/bookings`)
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("bookings");
            container.innerHTML = "";

            if (data.bookings.length === 0) {
                container.innerHTML = "<p>No bookings for this event.</p>";
                return;
            }

            data.bookings.forEach(b => {
                const div = document.createElement("div");
                div.innerHTML = `
                    Booking ID: ${b.id} |
                    User ID: ${b.user_id} |
                    Seat ID: ${b.seat_id}
                `;
                container.appendChild(div);
            });
        });
}

function deleteEvent(id) {
    fetch(`/api/events/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        alert("Event deleted");
        loadEvents();
    });
}

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}
