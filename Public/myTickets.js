async function loadTickets() {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    const res = await fetch("/api/bookings/my", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    if (!res.ok) {
        alert("Failed to load tickets");
        return;
    }

    const container = document.getElementById("tickets");
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    data.forEach(ticket => {
        const div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.padding = "10px";
        div.style.marginBottom = "10px";

        div.innerHTML = `
            <h3>${ticket.name}</h3>
            <p>Date: ${ticket.date}</p>
            <p>Location: ${ticket.location}</p>
            <p>Booking ID: ${ticket.bookingId}</p>
        `;

        container.appendChild(div);
    });
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

loadTickets();
