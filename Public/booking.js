const params = new URLSearchParams(window.location.search);
const eventId = params.get("event");

function book() {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
        alert("You must be logged in");
        window.location.href = "login.html";
        return;
    }

    fetch("/api/bookings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId,
            eventId
        })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Booking failed");
        }
        return res.json();
    })
    .then(data => {
        // ✅ redirect to receipt page with bookingId
        window.location.href = `receipt.html?bookingId=${data.bookingId}`;
    })
    .catch(err => {
        console.error(err);
        alert("Booking failed");
    });
}
