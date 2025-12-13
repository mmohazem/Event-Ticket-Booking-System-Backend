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

    // simple fake seat id (since you don’t have seats table)
    const seatId = Math.floor(Math.random() * 1000) + 1;

    fetch("/api/bookings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId,
            eventId,
            seatId
        })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Booking failed");
        }
        return res.json();
    })
    .then(() => {
        alert("Booking successful");
        window.location.href = "events.html";
    })
    .catch(err => {
        console.error(err);
        alert("Booking failed");
    });
}
