async function loadEvents() {
    const token = localStorage.getItem("token");

    // 🚫 Not logged in
    if (!token) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    const res = await fetch("/api/events", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    // 🚫 Token invalid / expired
    if (!res.ok) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "login.html";
        return;
    }

    const data = await res.json();
    const events = data.events;

    const container = document.getElementById("events");
    container.innerHTML = "";

    events.forEach(event => {
        const div = document.createElement("div");

        div.innerHTML = `
            <div class="event-card">
                <img src="images/${getEventImage(event.name)}" class="event-img">
                <h3>${event.name}</h3>
                <p><strong>Location:</strong> ${event.location}</p>
                <p><strong>Date:</strong> ${event.date}</p>
                <p><strong>Total Tickets:</strong> ${event.totalTickets}</p>
                <button onclick="goToEvent(${event.id})">Book Tickets</button>
            </div>
        `;

        container.appendChild(div);
    });
}

function goToEvent(id) {
    window.location.href = `booking.html?event=${id}`;
}

// Map event name → image
function getEventImage(name) {
    if (name.includes("Dubai")) return "Dubai Event.jpg";
    if (name.includes("Cairo")) return "Cairo Event.jpg";
    if (name.includes("Rio")) return "Rio Event.jpg";
    if (name.includes("Vegas")) return "Las Vegas Event.jpg";
    if (name.includes("Ibiza")) return "Ibiza Event.jpg";
    if (name.includes("Turks")) return "Turks and Caicos Event.jpg";
    return "default.jpg";
}

loadEvents();
