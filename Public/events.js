function showWelcomeUser() {
  const username = localStorage.getItem("username");
  const welcome = document.getElementById("welcomeText");
  if (welcome && username) welcome.innerText = `Welcome, ${username}`;
}

function findLogoutButton() {
  const buttons = Array.from(document.querySelectorAll("button"));
  return buttons.find(b => (b.textContent || "").trim().toLowerCase() === "logout") || null;
}

function injectMyTicketsButton() {
  if (document.getElementById("myTicketsBtn")) return;

  const logoutBtn = findLogoutButton();
  if (!logoutBtn) return;

  const btn = document.createElement("button");
  btn.id = "myTicketsBtn";
  btn.textContent = "My Tickets";

  btn.style.background = "#2563eb";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.padding = "10px 18px";
  btn.style.borderRadius = "8px";
  btn.style.cursor = "pointer";
  btn.style.marginRight = "12px";

  btn.addEventListener("click", () => {
    window.location.href = "myTickets.html";
  });

  logoutBtn.parentElement.insertBefore(btn, logoutBtn);
}

function attachLogoutHandler() {
  const logoutBtn = findLogoutButton();
  if (!logoutBtn) return;

  if (logoutBtn.dataset.bound === "1") return;
  logoutBtn.dataset.bound = "1";

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    window.location.href = "login.html";
  });
}

async function loadEvents() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  injectMyTicketsButton();
  attachLogoutHandler();
  showWelcomeUser();

  const res = await fetch("/api/events", {
    headers: { Authorization: "Bearer " + token }
  });

  if (!res.ok) {
    localStorage.removeItem("token");
    window.location.href = "login.html";
    return;
  }

  const data = await res.json();
  const events = data.events || [];

  const container = document.getElementById("events");
  if (!container) return;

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

function getEventImage(name) {
  if (name.includes("Dubai")) return "Dubai Event.jpg";
  if (name.includes("Cairo")) return "Cairo Event.jpg";
  if (name.includes("Rio")) return "Rio Event.jpg";
  if (name.includes("Vegas")) return "Las Vegas Event.jpg";
  if (name.includes("Ibiza")) return "Ibiza Event.jpg";
  if (name.includes("Turks")) return "Turks and Caicos Event.jpg";
  return "default.jpg";
}

document.addEventListener("DOMContentLoaded", () => {
  loadEvents();
});
