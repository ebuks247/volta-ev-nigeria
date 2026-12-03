// ===== Settings you can change =====
// Your WhatsApp number, in international format with no "+" or spaces.
// Example: 2348012345678
const WHATSAPP_NUMBER = "2340000000000";

// Vehicles on the site. Change names, prices and details here.
// weekly: the hire payment per week (use 0 if the vehicle is cash or order only).
const VEHICLES = [
  { type: "bike", name: "Volta Okada S", tag: "In stock, Lagos", cash: "₦1,350,000", weekly: 25000, photo: "okada",
    specs: ["About 100 km per charge", "Swap batteries at the Volta hub", "Built for passengers and dispatch"] },
  { type: "bike", name: "Volta Dispatch", tag: "In stock, Lagos", cash: "₦1,450,000", weekly: 27000, photo: "dispatch",
    specs: ["Rear rack for delivery boxes", "GPS tracking included", "Bulk prices for logistics firms"] },
  { type: "keke", name: "Volta Keke 3", tag: "In stock, Lagos", cash: "₦3,100,000", weekly: 35000, photo: "keke",
    specs: ["Three passengers and the driver", "Swappable battery pack", "For keke operators and fleets"] },
  { type: "keke", name: "Volta Keke Cargo", tag: "Arriving January", cash: "₦3,300,000", weekly: 38000, photo: "kekeCargo",
    specs: ["Flatbed for market goods", "Strong rear suspension", "Bulk deals for cooperatives"] },
  { type: "car", name: "Range-extender SUV", tag: "Sourced to order", cash: "Price on request", weekly: 0, photo: "suv",
    specs: ["Electric drive with petrol backup", "No public charger needed", "For professionals and company fleets"] },
  { type: "car", name: "Hybrid saloon", tag: "Sourced to order", cash: "Price on request", weekly: 0, photo: "saloon",
    specs: ["Uses far less fuel", "Easy to service in Nigeria", "Suits ride-hailing work"] }
];

// Photos (free to use under the Unsplash License). Every vehicle faces right:
// "flip: true" mirrors a photo that faces left. "focus" says which part of the photo to keep.
const PHOTOS = {
  okada:     { id: "1623079399942-368de709ea32", focus: "30% 70%", flip: false, alt: "Electric scooter-style okada parked beside a wall charger" },
  dispatch:  { id: "1610267037558-fc6443c78947", focus: "60% 60%", flip: false, alt: "Black electric okada parked in a courtyard" },
  keke:      { id: "1738555181172-7a26a8d5843e", focus: "50% 60%", flip: false, alt: "Yellow keke parked on the roadside" },
  kekeCargo: { id: "1763472054831-14005b3ee0eb", focus: "80% 70%", flip: false, alt: "Yellow keke parked in front of a shop shutter" },
  suv:       { id: "1711921127509-ad697497c7f3", focus: "40% 60%", flip: false, alt: "Silver electric SUV on a gravel road" },
  saloon:    { id: "1638618164682-12b986ec2a75", focus: "50% 72%", flip: true,  alt: "White hybrid saloon car parked outdoors" }
};
const TYPE_PHOTO = { bike: "okada", keke: "keke", car: "suv" };

function photoTag(key, sizes) {
  const p = PHOTOS[key];
  const url = (w) => `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=${w}&q=70`;
  return `<img class="photo${p.flip ? " flip" : ""}" src="${url(800)}" srcset="${url(480)} 480w, ${url(800)} 800w, ${url(1200)} 1200w" sizes="${sizes}" style="object-position:${p.focus}" alt="${p.alt}" loading="lazy" decoding="async">`;
}

// Fuel numbers for the savings calculator (naira per km).
// From the 200 km estimate: ₦22,500 petrol, ₦4,500 charging.
const PETROL_PER_KM = 22500 / 200;
const EV_PER_KM = 4500 / 200;
const WORK_DAYS = 6;

// ===== Helpers =====
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const naira = (n) => "₦" + Math.round(n).toLocaleString("en-NG");
const whatsapp = (text) => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

// Line drawings of each vehicle (side view).
const ART = {
  bike: `<svg viewBox="0 0 220 120" aria-hidden="true" fill="none" stroke="#0B1F33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="50" cy="90" r="22" fill="#fff"/><circle cx="172" cy="90" r="22" fill="#fff"/>
    <path d="M150 74 L162 34 M150 32 H176"/>
    <path d="M28 78 Q30 56 58 54 H116 Q128 54 134 64 L146 78 Z" fill="#fff"/>
    <path d="M62 46 H112"/><path d="M146 78 H158"/>
    <path d="M96 58 l-8 12 h8 l-4 10 12-15 h-8 z" fill="#D7F64A" stroke-width="2.5"/></svg>`,
  keke: `<svg viewBox="0 0 220 120" aria-hidden="true" fill="none" stroke="#0B1F33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 22 H148 Q156 22 160 30 L174 62"/><path d="M34 22 V62"/><path d="M96 22 V62"/>
    <path d="M22 88 V68 Q22 62 30 62 H162 Q178 64 186 78 L192 88 Z" fill="#fff"/>
    <circle cx="58" cy="92" r="16" fill="#fff"/><circle cx="176" cy="92" r="14" fill="#fff"/>
    <path d="M132 64 l-7 11 h7 l-3 9 11-14 h-7 z" fill="#D7F64A" stroke-width="2.5"/></svg>`,
  car: `<svg viewBox="0 0 220 120" aria-hidden="true" fill="none" stroke="#0B1F33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 84 V66 L46 58 L76 32 H146 L176 58 L204 64 V84 Z"/><path d="M84 38 L66 58 H170 L144 38 Z"/>
    <circle cx="60" cy="88" r="16" fill="#fff"/><circle cx="164" cy="88" r="16" fill="#fff"/>
    <path d="M114 64 l-7 12 h7 l-3 10 11-15 h-7 z" fill="#D7F64A" stroke-width="2.5"/></svg>`
};
const KIND = { bike: "Electric okada", keke: "Electric keke", car: "Car" };

// ===== Listings (home page and Volta Direct) =====
const listingsEl = $("#listings");
const directOnly = listingsEl && listingsEl.dataset.show === "cash";
let state = { type: "all", budget: "any", mode: "hire" };

function renderListings() {
  if (!listingsEl) return;
  const list = VEHICLES.filter((v) =>
    (!directOnly || v.type !== "car") &&
    (state.type === "all" || v.type === state.type) &&
    (state.budget === "any" || (v.weekly > 0 && v.weekly <= Number(state.budget)))
  );
  $("#result-count").textContent = list.length === 1 ? "1 vehicle" : list.length + " vehicles";
  if (!list.length) {
    listingsEl.innerHTML = `<div class="empty"><h3>Nothing fits that budget yet</h3><p class="muted">Raise the weekly budget, or message us and we’ll find one.</p></div>`;
    return;
  }
  listingsEl.innerHTML = list.map((v) => `
    <article class="listing">
      <div class="listing-art">${photoTag(v.photo, "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 380px")}<span class="listing-tag">${v.tag}</span></div>
      <div class="listing-body">
        <span class="listing-kind">${KIND[v.type]}</span>
        <h3>${v.name}</h3>
        <div class="listing-price">
          <b>${v.cash}</b>
          ${v.weekly && !directOnly ? `<span>or ${naira(v.weekly)} a week</span>` : ""}
        </div>
        <ul class="listing-specs">${v.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
        <a class="btn btn-dark btn-small" target="_blank" rel="noopener"
           href="${whatsapp("Hello Volta, I'm interested in the " + v.name + ".")}">Ask about this ${v.type === "car" ? "car" : v.type === "keke" ? "keke" : "okada"}</a>
      </div>
    </article>`).join("");
}

function setType(type) {
  state.type = type;
  $$(".chip").forEach((c) => c.classList.toggle("is-on", c.dataset.filter === type));
  if ($("#f-type")) $("#f-type").value = type;
  renderListings();
}
$$(".chip").forEach((c) => c.addEventListener("click", () => setType(c.dataset.filter)));

// Shop-by-type tiles (home)
$$(".type-art").forEach((el) => (el.innerHTML = photoTag(TYPE_PHOTO[el.dataset.art], "(max-width: 640px) 100vw, 380px")));
$$(".type").forEach((t) => t.addEventListener("click", () => {
  setType(t.dataset.jump);
  $("#vehicles").scrollIntoView();
}));

// Hero search (home)
$$(".tab").forEach((tab) => tab.addEventListener("click", () => {
  $$(".tab").forEach((t) => { t.classList.toggle("is-on", t === tab); t.setAttribute("aria-selected", t === tab); });
  state.mode = tab.dataset.mode;
  $("#f-budget").disabled = state.mode === "buy";
  $("#f-budget-label").textContent = state.mode === "buy" ? "Weekly budget (hire only)" : "Weekly budget";
}));
if ($("#finder")) $("#finder").addEventListener("submit", (e) => {
  e.preventDefault();
  state.budget = state.mode === "buy" ? "any" : $("#f-budget").value;
  setType($("#f-type").value);
  $("#vehicles").scrollIntoView();
});
renderListings();

// ===== Savings calculator (home) =====
function updateSavings() {
  const km = Number($("#km").value);
  const petrol = km * PETROL_PER_KM * WORK_DAYS;
  const ev = km * EV_PER_KM * WORK_DAYS;
  $("#km-out").textContent = km + " km";
  $("#petrol-week").textContent = naira(petrol);
  $("#ev-week").textContent = naira(ev);
  $("#saving-week").textContent = naira(petrol - ev) + " a week";
  $("#m-petrol").style.width = "100%";
  $("#m-ev").style.width = (ev / petrol * 100) + "%";
}
if ($("#km")) { $("#km").addEventListener("input", updateSavings); updateSavings(); }

// ===== Hire calculator (Volta Hire) =====
const PLAN_WEEKLY = { bike: 25000, keke: 35000 };
let hirePlan = "bike";
function updateHire() {
  const km = Number($("#h-km").value);
  const petrol = km * PETROL_PER_KM * WORK_DAYS;
  const ev = km * EV_PER_KM * WORK_DAYS;
  const plan = PLAN_WEEKLY[hirePlan];
  const left = petrol - ev - plan;
  $("#h-km-out").textContent = km + " km";
  $("#h-petrol").textContent = naira(petrol);
  $("#h-ev").textContent = "−" + naira(ev);
  $("#h-plan").textContent = "−" + naira(plan);
  $("#h-left").textContent = left >= 0 ? naira(left) + " a week" : "−" + naira(-left) + " a week";
}
if ($("#h-km")) {
  $("#h-km").addEventListener("input", updateHire);
  $$(".seg-btn").forEach((b) => b.addEventListener("click", () => {
    $$(".seg-btn").forEach((x) => x.classList.toggle("is-on", x === b));
    hirePlan = b.dataset.plan;
    updateHire();
  }));
  updateHire();
}
// Plan buttons pick the vehicle in the application form
$$("[data-plan]").forEach((a) => {
  if (a.tagName !== "A") return;
  a.addEventListener("click", () => { if ($("#hire-vehicle")) $("#hire-vehicle").value = a.dataset.plan; });
});

// ===== Volta Direct: model list in the order form =====
if ($("#direct-model")) {
  $("#direct-model").innerHTML = VEHICLES.filter((v) => v.type !== "car")
    .map((v) => `<option>${v.name} (${v.cash})</option>`).join("");
}

// ===== Forms open WhatsApp with the message filled in =====
function sendViaWhatsApp(formId, title) {
  const form = $(formId);
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lines = [title];
    for (const [k, v] of new FormData(e.target).entries()) lines.push(k + ": " + v);
    window.open(whatsapp(lines.join("\n")), "_blank", "noopener");
  });
}
sendViaWhatsApp("#hire-form", "Volta Hire application");
sendViaWhatsApp("#deal-form", "Bulk quote request");
sendViaWhatsApp("#connect-form", "Volta Connect quote request");
sendViaWhatsApp("#direct-form", "Volta Direct order");

// ===== Fleet dashboard sample (home) =====
const ROWS = [
  ["VLT-0142", "Musa A.", 92, true],
  ["VLT-0157", "Chinedu O.", 64, true],
  ["VLT-0163", "Tunde B.", 18, true],
  ["VLT-0171", "Ibrahim K.", 77, false],
  ["VLT-0188", "Emeka N.", 85, true]
];
if ($("#console-rows")) $("#console-rows").innerHTML = ROWS.map(([id, rider, batt, paid]) => `
  <tr><td>${id}</td><td>${rider}</td>
  <td><span class="batt ${batt < 25 ? "low" : ""}"><i><b style="width:${batt}%"></b></i>${batt}%</span></td>
  <td><span class="status ${paid ? "paid" : "due"}">${paid ? "Paid" : "Due"}</span></td></tr>`).join("");

// ===== Menus =====
const menuBtn = $(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = $("#menu").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));

const bizMenu = $(".has-menu");
const bizBtn = $(".menu-trigger");
bizBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = bizMenu.classList.toggle("open");
  bizBtn.setAttribute("aria-expanded", open);
});
document.addEventListener("click", (e) => {
  if (!bizMenu.contains(e.target)) { bizMenu.classList.remove("open"); bizBtn.setAttribute("aria-expanded", false); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { bizMenu.classList.remove("open"); bizBtn.setAttribute("aria-expanded", false); }
});

// ===== Small things =====
$$(".wa-link").forEach((a) => (a.href = whatsapp("Hello Volta, I'd like to know more.")));
if ($("#seller-wa")) $("#seller-wa").href = whatsapp("Hello Volta Connect, I sell electric vehicles and would like to list them.");
$$(".year").forEach((el) => (el.textContent = new Date().getFullYear()));
