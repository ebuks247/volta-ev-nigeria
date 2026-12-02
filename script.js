// ===== Settings you can change =====
// Put your WhatsApp number here, in international format with no "+" or spaces.
// Example: 2348012345678
const WHATSAPP_NUMBER = "2340000000000";

// The vehicles shown on the site. Change names and prices here.
const VEHICLES = [
  { type: "bike", name: "Volta Okada S", price: "₦1,350,000", weekly: "₦100k deposit + ₦25k/week",
    specs: ["Up to ~100 km per charge", "Battery swap at Volta hubs", "For okada and dispatch"] },
  { type: "bike", name: "Volta Dispatch Cargo", price: "Ask for price", weekly: "Hire available",
    specs: ["Rear carrier for deliveries", "Bulk prices for logistics firms", "GPS tracking included"] },
  { type: "keke", name: "Volta Keke 3", price: "₦3,100,000", weekly: "₦250k deposit + ₦35k/week",
    specs: ["Seats 3 passengers + driver", "Swappable battery pack", "For keke operators and fleets"] },
  { type: "keke", name: "Volta Keke Cargo", price: "Ask for price", weekly: "Hire available",
    specs: ["Flatbed for goods", "Market and farm deliveries", "Bulk deals for cooperatives"] },
  { type: "car", name: "Range-extender SUV", price: "Ask for price", weekly: "Brokered via deal desk",
    specs: ["Electric drive + petrol backup", "No public charger needed", "For professionals and company fleets"] },
  { type: "car", name: "Hybrid sedan", price: "Ask for price", weekly: "Brokered via deal desk",
    specs: ["Uses far less fuel", "Easy to service", "Ride-hailing friendly"] }
];

// ===== Little helpers =====
const $ = (s) => document.querySelector(s);
function whatsapp(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

const ICONS = {
  bike: '<svg viewBox="0 0 200 110" aria-hidden="true"><circle cx="45" cy="78" r="26" fill="none" stroke="#D7F64A" stroke-width="7"/><circle cx="155" cy="78" r="26" fill="none" stroke="#D7F64A" stroke-width="7"/><path d="M45 78 L85 40 H125 L155 78 M85 40 L100 78 H130" fill="none" stroke="#EDEFE7" stroke-width="7" stroke-linejoin="round"/><path d="M118 22 L108 40 H116 L112 54 L126 34 H118 Z" fill="#D7F64A"/></svg>',
  keke: '<svg viewBox="0 0 200 110" aria-hidden="true"><path d="M40 75 V35 Q40 20 60 20 H140 Q165 20 168 45 L172 75 Z" fill="none" stroke="#EDEFE7" stroke-width="7" stroke-linejoin="round"/><circle cx="62" cy="82" r="16" fill="#16191C" stroke="#D7F64A" stroke-width="7"/><circle cx="150" cy="82" r="16" fill="#16191C" stroke="#D7F64A" stroke-width="7"/><path d="M104 30 L92 52 H101 L96 68 L114 44 H105 Z" fill="#D7F64A"/></svg>',
  car: '<svg viewBox="0 0 200 110" aria-hidden="true"><path d="M20 75 V58 L45 52 L70 30 H135 L160 52 L182 58 V75 Z" fill="none" stroke="#EDEFE7" stroke-width="7" stroke-linejoin="round"/><circle cx="58" cy="80" r="15" fill="#16191C" stroke="#D7F64A" stroke-width="7"/><circle cx="145" cy="80" r="15" fill="#16191C" stroke="#D7F64A" stroke-width="7"/><path d="M106 36 L96 54 H104 L100 68 L114 48 H106 Z" fill="#D7F64A"/></svg>'
};
const LABELS = { bike: "E-motorcycle", keke: "E-keke", car: "Car" };

// ===== Vehicle cards =====
function showVehicles(filter) {
  const list = VEHICLES.filter((v) => filter === "all" || v.type === filter);
  $("#vehicles").innerHTML = list.map((v) => `
    <article class="card vehicle">
      <div class="pic">${ICONS[v.type]}</div>
      <p class="type">${LABELS[v.type]}</p>
      <h3>${v.name}</h3>
      <p class="price">${v.price}</p>
      <p>${v.weekly}</p>
      <ul class="specs">${v.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
      <div class="actions">
        <a class="btn small" href="${whatsapp("Hello Volta, I'm interested in the " + v.name + ".")}" target="_blank" rel="noopener">Ask on WhatsApp</a>
      </div>
    </article>`).join("");
}
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    showVehicles(chip.dataset.filter);
  });
});
showVehicles("all");

// ===== Hire calculator =====
const PLANS = {
  bike: { deposit: 100000, weekly: 25000, weeks: 78 },
  keke: { deposit: 250000, weekly: 35000, weeks: 104 }
};
const naira = (n) => "₦" + Math.round(n).toLocaleString("en-NG");
function updateCalc() {
  const p = PLANS[$("#calc-vehicle").value];
  $("#c-deposit").textContent = naira(p.deposit);
  $("#c-weekly").textContent = naira(p.weekly);
  $("#c-weeks").textContent = p.weeks + " weeks";
  $("#c-daily").textContent = "≈ " + naira(Math.round(p.weekly / 6 / 100) * 100);
}
$("#calc-vehicle").addEventListener("change", updateCalc);
updateCalc();

// ===== Forms send a ready-made WhatsApp message =====
function formToWhatsApp(formId, title) {
  $(formId).addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const lines = [title];
    for (const [k, v] of data.entries()) lines.push(k + ": " + v);
    window.open(whatsapp(lines.join("\n")), "_blank", "noopener");
  });
}
formToWhatsApp("#hire-form", "Hire application (Volta EV)");
formToWhatsApp("#deal-form", "Quote request (Volta EV deal desk)");

// ===== Fleet dashboard sample rows =====
const ROWS = [
  ["VLT-0142", "Musa A.", "92%", true], ["VLT-0157", "Chinedu O.", "64%", true],
  ["VLT-0163", "Tunde B.", "18%", true], ["VLT-0171", "Ibrahim K.", "77%", false],
  ["VLT-0188", "Emeka N.", "85%", true]
];
$("#dash-rows").innerHTML = ROWS.map(([id, rider, batt, paid]) =>
  `<tr><td>${id}</td><td>${rider}</td><td>${batt}</td><td><span class="pill ${paid ? "ok" : "late"}">${paid ? "Paid" : "Late"}</span></td></tr>`).join("");

// ===== Small things =====
$("#wa-link").href = whatsapp("Hello Volta, I'd like to know more.");
$("#year").textContent = new Date().getFullYear();
const menuBtn = $(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = $("#menu").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));
