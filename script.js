// 1. Service Data (No fixed prices—quoted by admin)
const services = [
  {
    id: "Local Ride (Passenger)",
    name: "Local Ride (Passenger)",
    time: "Fast pickup",
    category: "Local Ride Request",
    description: "Safe, reliable local rides across town. Distance and fare confirmed by admin."
  },
  {
    id: "Standard Courier",
    name: "Standard Courier",
    time: "Same-day / Next-day",
    category: "Direct Parcel Delivery",
    description: "Everyday parcel delivery for documents and small packages."
  },
  {
    id: "Express Same-Day",
    name: "Express Same-Day",
    time: "Priority dispatch",
    category: "Direct Parcel Delivery",
    description: "Urgent point-to-point delivery across the city."
  },
  {
    id: "Store Run / Errand Pickup",
    name: "Store Run / Errand Pickup",
    time: "On-demand",
    category: "Pharmacy Run",
    description: "Our courier buys your items from a pharmacy, food vendor, or shop and delivers them."
  },
  {
    id: "Heavy Cargo / Van",
    name: "Heavy Cargo / Van",
    time: "Scheduled pickup",
    category: "Direct Parcel Delivery",
    description: "Dedicated van transport for bulk orders, appliances, or office moves."
  },
  {
    id: "Bus Ticket Booking",
    name: "Bus Ticket Booking",
    time: "Instant confirmation",
    category: "Bus Ticket Booking",
    description: "Secure your seat for VIP, VVIP, or STC bus services."
  }
];

// 2. Store, Ride & Errand Categories
const stores = [
  {
    service: "Local Ride (Passenger)",
    category: "Local Ride Request",
    title: "Request a Local Ride",
    subtitle: "Point-to-point passenger transport",
    placeholder: "Add landmark details, number of passengers, or pickup notes for the driver."
  },
  {
    service: "Store Run / Errand Pickup",
    category: "Pharmacy Run",
    title: "Pharmacy & Health",
    subtitle: "Prescriptions, OTC medicine & toiletries",
    placeholder: "List the medicine names, dosages, or prescription details for the courier."
  },
  {
    service: "Store Run / Errand Pickup",
    category: "Food Vendor",
    title: "Food Vendors & Restaurants",
    subtitle: "Local dishes, fast food & takeout",
    placeholder: "Specify meal names, portions, sides, and preferences (e.g., extra sauce, no pork, spice level)."
  },
  {
    service: "Store Run / Errand Pickup",
    category: "Supermarket / Groceries",
    title: "Supermarket & Groceries",
    subtitle: "Everyday essentials, drinks & fresh produce",
    placeholder: "List each item, brand preference, quantity, and acceptable substitutes if out of stock."
  },
  {
    service: "Store Run / Errand Pickup",
    category: "Custom Errand",
    title: "Other Shops & Custom Errands",
    subtitle: "Hardware, electronics, documents & more",
    placeholder: "Describe what the courier should buy or pick up, plus any receipt instructions."
  }
];
const WHATSAPP_NUMBER = "233556142057"; // replace with your actual Warthogs Express WhatsApp number

// Grab HTML elements
const serviceGrid = document.getElementById("service-grid");
const storeGrid = document.getElementById("store-grid");
const serviceTier = document.getElementById("service-tier");
const storeCategory = document.getElementById("store-category");
const purchaseDesc = document.getElementById("purchase-desc");
const bookingForm = document.getElementById("booking-form");
const bookingConfirmation = document.getElementById("booking-confirmation");
const bookingsList = document.getElementById("bookings-list");

let bookings = JSON.parse(localStorage.getItem("warthogs_bookings")) || [];

// 3. Render Service Cards
function renderServices() {
  serviceGrid.innerHTML = "";

  services.forEach(function(service) {
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <div>
        <h3>${service.name}</h3>
        <p class="service-meta">ETA: ${service.time}</p>
        <p>${service.description}</p>
        <p class="service-price" style="font-size: 1rem;">Price: Quoted by Admin</p>
      </div>
      <button class="btn-outline">Select Service</button>
    `;

    card.querySelector("button").addEventListener("click", function() {
      serviceTier.value = service.id;
      storeCategory.value = service.category;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });

    serviceGrid.appendChild(card);
  });
}

// 4. Render Store, Ride & Errand Cards
function renderStores() {
  storeGrid.innerHTML = "";

  stores.forEach(function(store) {
    const card = document.createElement("div");
    card.className = "service-card store-card";
    const btnText = store.category === "Local Ride Request" ? "Book a Ride" : `Order from ${store.title}`;

    card.innerHTML = `
      <div>
        <h3>${store.title}</h3>
        <p class="service-meta">${store.subtitle}</p>
      </div>
      <button class="btn-outline">${btnText}</button>
    `;

    card.querySelector("button").addEventListener("click", function() {
      serviceTier.value = store.service;
      storeCategory.value = store.category;
      purchaseDesc.placeholder = store.placeholder;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      purchaseDesc.focus();
    });

    storeGrid.appendChild(card);
  });
}

//// 5. Handle Booking Form Submission
bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const refId = "WHE-" + Math.floor(1000 + Math.random() * 9000);
  const budgetVal = document.getElementById("item-budget").value.trim();
  const description = purchaseDesc.value.trim() || "None provided";
  const isRide = storeCategory.value === "Local Ride Request";

  const paymentMethod = document.getElementById("payment-method").value;
  const momoNumber = document.getElementById("momo-number").value.trim();
  const paymentDisplay = paymentMethod === "Cash on Delivery / Pickup"
    ? paymentMethod
    : `${paymentMethod}${momoNumber ? ` (${momoNumber})` : ""}`;

  const newBooking = {
    id: refId,
    name: document.getElementById("cust-name").value.trim(),
    phone: document.getElementById("cust-phone").value.trim(),
    service: serviceTier.value,
    category: storeCategory.value,
    budget: budgetVal ? `GHS ${parseFloat(budgetVal).toFixed(2)}` : (isRide ? "N/A (Ride)" : "Not specified"),
    pickup: document.getElementById("pickup-addr").value.trim(),
    dropoff: document.getElementById("dropoff-addr").value.trim(),
    description: description,
    payment: paymentDisplay,
    status: "Awaiting Admin Quote",
    date: new Date().toLocaleString()
  };

  bookings.unshift(newBooking);
  localStorage.setItem("warthogs_bookings", JSON.stringify(bookings));

  const detailsLine = isRide
    ? `Passengers / Notes: ${newBooking.description}`
    : `Purchase Description: ${newBooking.description}\nItem Budget: ${newBooking.budget}`;

  const summaryText =
    `Hello Warthogs Express! I'd like to request a quote and book:\n` +
    `Ref: ${newBooking.id}\n` +
    `Service: ${newBooking.service} (${newBooking.category})\n` +
    `Name: ${newBooking.name}\n` +
    `Phone: ${newBooking.phone}\n` +
    `Pickup: ${newBooking.pickup}\n` +
    `Drop-off: ${newBooking.dropoff}\n` +
    `${detailsLine}\n` +
    `Payment Method: ${newBooking.payment}\n` +
    `Status: Please confirm distance and price.`;

  bookingConfirmation.innerHTML = `
    <div class="confirmation-box">
      <h3>Request Sent! (Ref: ${newBooking.id})</h3>
      <p><strong>Status:</strong> Awaiting Admin Quote (Distance &amp; Price)</p>
      <p><strong>Service:</strong> ${newBooking.service} — ${newBooking.category}</p>
      <p><strong>Customer:</strong> ${newBooking.name} (${newBooking.phone})</p>
      <p><strong>Route:</strong> ${newBooking.pickup} &rarr; ${newBooking.dropoff}</p>
      <p><strong>${isRide ? "Driver Notes" : "Courier Instructions"}:</strong> ${newBooking.description}</p>
      ${isRide ? "" : `<p><strong>Item Budget:</strong> ${newBooking.budget}</p>`}
      <p style="margin-top: 8px;"><em>Send this request on WhatsApp so our admin can reply with your exact distance and price:</em></p>
      <a class="btn-whatsapp" id="wa-send-btn" href="https://wa.me/${233556142057}?text=${encodeURIComponent(summaryText)}" target="_blank">
  Send Order on WhatsApp
</a>
      <p id="copy-note" style="font-size: 0.85rem; margin-top: 6px;"></p>
    </div>
  `;

  document.getElementById("wa-send-btn").addEventListener("click", function() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summaryText).then(function() {
        document.getElementById("copy-note").textContent =
          "Request details copied! Just paste and send in WhatsApp.";
      });
    }
  });

  bookingForm.reset();
  renderBookings();
});

// 6. Render Saved Bookings History
function renderBookings() {
  if (bookings.length === 0) {
    bookingsList.innerHTML = `<p class="muted">No bookings yet. Submit a request above to see it saved here.</p>`;
    return;
  }

  bookingsList.innerHTML = "";

  bookings.forEach(function(item, index) {
    const isRide = item.category === "Local Ride Request";
    const row = document.createElement("div");
    row.className = "booking-item";
    row.innerHTML = `
      <div class="booking-info">
        <strong>${item.id} — ${item.category}</strong>
        <span class="status-badge">${item.status || "Awaiting Admin Quote"}</span>
        <p>${item.name} • ${item.phone}${isRide ? "" : ` • Budget: ${item.budget}`}</p>
        <p>${item.pickup} &rarr; ${item.dropoff} • ${item.date}</p>
        <p><em>${isRide ? "Notes" : "Instructions"}:</em> ${item.description}</p>
      </div>
      <button class="btn-danger" data-index="${index}">Cancel</button>
    `;

    row.querySelector(".btn-danger").addEventListener("click", function() {
      bookings.splice(index, 1);
      localStorage.setItem("warthogs_bookings", JSON.stringify(bookings));
      renderBookings();
    });

    bookingsList.appendChild(row);
  });
}

// 7. Initialize App
renderServices();
renderStores();
renderBookings();
// 8. Dark Mode Toggle (saved in localStorage)
const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("warthogs_theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light";
}

themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("warthogs_theme", isDark ? "dark" : "light");
});
// Bus Ticket Booking (VIP, VVIP, STC) -> WhatsApp
const ticketForm = document.getElementById("ticket-form");

if (ticketForm) {
  ticketForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const operator = document.getElementById("ticket-operator").value.trim();
    const passengers = document.getElementById("ticket-passengers").value;
    const fullName = document.getElementById("ticket-name").value.trim();
    const phone = document.getElementById("ticket-phone").value.trim();
    const from = document.getElementById("ticket-from").value.trim();
    const to = document.getElementById("ticket-to").value.trim();
    const date = document.getElementById("ticket-date").value;
    const time = document.getElementById("ticket-time").value;
    const notes = document.getElementById("ticket-notes").value.trim() || "None";

    const ticketMessage =
`Hello Warthogs Express! I would like to book a bus ticket:

*Operator:* ${operator}
*Passengers:* ${passengers}
*Name:* ${fullName}
*Phone:* ${phone}
*From:* ${from}
*To:* ${to}
*Travel Date:* ${date}
*Preferred Time:* ${time}
*Notes:* ${notes}`;

    // Uses your existing WHATSAPP_NUMBER if defined in script.js
    const targetNumber = typeof WHATSAPP_NUMBER !== "undefined" ? WHATSAPP_NUMBER : "233556142057";
    const waUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(ticketMessage)}`;

    window.open(waUrl, "_blank");
  });
}
