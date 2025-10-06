// /public/script.js
document.addEventListener("DOMContentLoaded", () => {
  const API_BASE = "/api";                    // relative path works when served by server.js
  const eventSelect = document.getElementById("eventSelect");
  const customEvent = document.getElementById("customEvent");
  const registrationForm = document.getElementById("registrationForm");
  const registerMessage = document.getElementById("registerMessage");
  const registrationList = document.getElementById("registrationList");
  const eventListDiv = document.getElementById("eventList");

  // Load events and populate UI
  fetch(`${API_BASE}/events`)
    .then(res => res.json())
    .then(events => {
      // populate dropdown and show cards
      events.forEach(event => {
        // option (value is id)
        const opt = document.createElement("option");
        opt.value = event.id;
        opt.textContent = `${event.name} (${event.date} - ${event.location})`;
        eventSelect.appendChild(opt);

        // card
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${event.name}</h3><p>${event.date} • ${event.location}</p>`;
        eventListDiv.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Error fetching events:", err);
      showMessage("Error loading events. Make sure the backend is running.", "red");
    });

  registrationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const selectedEventId = eventSelect.value;
    const typedEvent = customEvent.value.trim();

    if (!name || !email) {
      showMessage("Name and email are required.", "red");
      return;
    }

    if (!selectedEventId && !typedEvent) {
      showMessage("Please select an event or type a custom event name.", "red");
      return;
    }

    // Prefer selectedEventId (RESTful). If typedEvent only, we'll POST to a default event (id=1)
    const targetEventId = selectedEventId ? parseInt(selectedEventId) : 1;
    const displayEventName = typedEvent || eventSelect.options[eventSelect.selectedIndex].text;

    try {
      const res = await fetch(`${API_BASE}/events/${targetEventId}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName: name, email })
      });

      const data = await res.json();
      if (!res.ok) {
        showMessage(data.error || "Registration failed", "red");
        return;
      }

      showMessage(`Registered: ${name} -> ${displayEventName}`, "green");

      // Add to UI list
      const li = document.createElement("li");
      li.textContent = `${name} (${email}) -> ${displayEventName}`;
      registrationList.appendChild(li);

      registrationForm.reset();
    } catch (err) {
      console.error("Registration error:", err);
      showMessage("Registration failed! see console", "red");
    }
  });

  function showMessage(msg, color = "black") {
    registerMessage.textContent = msg;
    registerMessage.style.color = color;
    setTimeout(() => {
      registerMessage.textContent = "";
    }, 3500);
  }
});
