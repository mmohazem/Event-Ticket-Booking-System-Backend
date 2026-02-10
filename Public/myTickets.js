function showWelcomeUser() {
  const username = localStorage.getItem("username");
  const el = document.getElementById("welcomeText");
  if (el && username) el.textContent = `Welcome, ${username}`;
}

function wireTopButtons() {
  const backBtn = document.getElementById("backEventsBtn");
  if (backBtn) backBtn.addEventListener("click", () => {
    window.location.href = "events.html";
  });

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    window.location.href = "login.html";
  });
}

async function loadTickets() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  showWelcomeUser();

  const res = await fetch("/api/bookings/my", {
    headers: { Authorization: "Bearer " + token }
  });

  const tickets = await res.json();
  const container = document.getElementById("tickets");
  container.innerHTML = "";

  if (!res.ok) {
    container.innerHTML = `<div class="empty-state">Failed to load tickets.</div>`;
    return;
  }

  if (!Array.isArray(tickets) || tickets.length === 0) {
    container.innerHTML = `<div class="empty-state">No bookings yet.</div>`;
    return;
  }

  tickets.forEach(ticket => {
    const card = document.createElement("div");
    card.className = "ticket-card";

    const bookingId = ticket.bookingId;

    card.innerHTML = `
      <h3>${ticket.name}</h3>
      <p><strong>Date:</strong> ${ticket.date}</p>
      <p><strong>Location:</strong> ${ticket.location}</p>
      <p><strong>Booking ID:</strong> ${bookingId}</p>

      <div class="ticket-actions">
        <button class="btn btn-secondary cancel-btn" data-booking-id="${bookingId}">
          Cancel Booking
        </button>
      </div>

      <div class="after-action"></div>
    `;

    container.appendChild(card);
  });

  document.querySelectorAll(".cancel-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const bookingId = btn.getAttribute("data-booking-id");
      cancelBooking(bookingId, btn);
    });
  });
}

async function cancelBooking(bookingId, btn) {
  const token = localStorage.getItem("token");
  const box = btn.closest(".ticket-card").querySelector(".after-action");

  const ok = confirm("Are you sure you want to cancel booking?");
  if (!ok) {
    showRedirect(box);
    return;
  }

  const res = await fetch(`/api/bookings/${bookingId}`, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token }
  });

  if (res.ok) {
    alert("Booking cancelled");
  } else {
    alert("Cancellation failed");
  }

  showRedirect(box);
}

function showRedirect(container) {
  container.innerHTML = `
    <div class="redirect-box">
      <button class="btn btn-primary" onclick="window.location.href='events.html'">
        Go to Events
      </button>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  wireTopButtons();
  loadTickets();
});
