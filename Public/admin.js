document.addEventListener("DOMContentLoaded", () => {
  protectAdminPage();
});

function getToken() {
  return localStorage.getItem("token");
}

async function protectAdminPage() {
  const token = getToken();
  if (!token) {
    alert("Admin access only.");
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch("/api/auth/me", {
      headers: { "Authorization": "Bearer " + token }
    });

    if (!res.ok) {
      alert("Session expired. Please login again.");
      window.location.href = "login.html";
      return;
    }

    const data = await res.json();

    
    if (!data.user || data.user.role !== "admin") {
      alert("Admin access only.");
      window.location.href = "events.html";
      return;
    }

    showWelcomeAdmin();
    loadEvents();
  } catch (e) {
    alert("Admin access only.");
    window.location.href = "login.html";
  }
}

function showWelcomeAdmin() {
  const topBar = document.querySelector(".top-bar");
  if (!topBar) return;

  let adminText = document.getElementById("adminMeText");
  if (!adminText) {
    adminText = document.createElement("div");
    adminText.id = "adminMeText";
    adminText.style.fontSize = "14px";
    adminText.style.opacity = "0.9";
    adminText.style.marginTop = "6px";
    topBar.appendChild(adminText);
  }

  adminText.innerText = "Welcome, Admin";
}

function loadEvents() {
  const token = getToken();

  fetch("/api/events", {
    headers: { "Authorization": "Bearer " + token }
  })
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("events");
      container.innerHTML = "";

      data.events.forEach(event => {
        const div = document.createElement("div");
        div.innerHTML = `
          <strong>${event.name}</strong> (${event.location})<br>
          <button onclick="viewBookings(${event.id}, '${event.name}', '${event.location}')">
            View Bookings
          </button>
          <hr>
        `;
        container.appendChild(div);
      });
    });
}

function viewBookings(eventId, eventName, eventLocation) {
  const token = getToken();

  fetch(`/api/admin/events/${eventId}/bookings`, {
    headers: { "Authorization": "Bearer " + token }
  })
    .then(res => {
      if (res.status === 403) {
        alert("Admin access only.");
        window.location.href = "events.html";
        return null;
      }
      if (!res.ok) return null;
      return res.json();
    })
    .then(data => {
      if (!data) return;

      const container = document.getElementById("bookings");
      container.innerHTML = "";

      const header = document.createElement("h4");
      header.style.marginBottom = "12px";
      header.innerText = `Bookings for: ${eventName} (${eventLocation})`;
      container.appendChild(header);

      if (!data.bookings || data.bookings.length === 0) {
        const p = document.createElement("p");
        p.innerText = "No bookings for this event.";
        container.appendChild(p);
        return;
      }

      data.bookings.forEach(b => {
        const div = document.createElement("div");
        div.innerHTML = `
          <p><strong>${b.username}</strong> booked this event</p>
          <p><strong>Booking ID:</strong> ${b.id}</p>
          <hr>
        `;
        container.appendChild(div);
      });
    });
}
