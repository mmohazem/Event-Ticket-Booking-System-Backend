const params = new URLSearchParams(window.location.search);
const bookingId = params.get("bookingId");

async function loadReceipt() {
    const res = await fetch(`/api/bookings/receipt/${bookingId}`);
    const data = await res.json();

    if (!res.ok) {
        alert("Failed to load receipt");
        return;
    }

    document.getElementById("receipt").innerHTML = `
        <h2>Booking Successful 🎉</h2>

        <p><strong>Booking ID:</strong> ${data.bookingId}</p>
        <p><strong>Event:</strong> ${data.name}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Date:</strong> ${data.date}</p>

        <br>
        <button onclick="goBack()">Back to Events</button>
    `;
}

function goBack() {
    window.location.href = "events.html";
}

loadReceipt();
