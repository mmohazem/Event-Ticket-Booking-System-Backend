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

            if (!data.bookings || data.bookings.length === 0) {
                container.innerHTML = "<p>No bookings for this event.</p>";
                return;
            }

            data.bookings.forEach(b => {
                const div = document.createElement("div");
                div.innerHTML = `
                    <p><strong>Booking ID:</strong> ${b.id}</p>
                    <p><strong>User ID:</strong> ${b.user_id}</p>
                    <hr>
                `;
                container.appendChild(div);
            });
        });
}

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}
