// ===== Settings you can change =====
// Your WhatsApp number, in international format with no "+" or spaces.
// Example: 2348012345678
const WHATSAPP_NUMBER = "2340000000000";

// Vehicles on the site. Change names, prices, labels and the two short features (chips) here.
// weekly: the hire payment per week (use 0 if the vehicle is cash or order only).
// status: "in" (in stock), "soon" (arriving) or "order" (sourced to order). chips: two short features.
const VEHICLES = [
  { type: "bike", name: "Volta Okada S", tag: "In stock, Lagos", status: "in", cash: "₦1,350,000", weekly: 25000, photo: "okada",
    chips: ["100 km a charge", "Battery swaps"] },
  { type: "bike", name: "Volta Dispatch", tag: "In stock, Lagos", status: "in", cash: "₦1,450,000", weekly: 27000, photo: "dispatch",
    chips: ["Delivery rack", "GPS tracking"] },
  { type: "keke", name: "Volta Keke 3", tag: "In stock, Lagos", status: "in", cash: "₦3,100,000", weekly: 35000, photo: "keke",
    chips: ["3 passengers", "Swappable battery"] },
  { type: "keke", name: "Volta Keke Cargo", tag: "Arriving January", status: "soon", cash: "₦3,300,000", weekly: 38000, photo: "kekeCargo",
    chips: ["Flatbed", "Strong suspension"] },
  { type: "car", name: "Range-extender SUV", tag: "Sourced to order", status: "order", cash: "Price on request", weekly: 0, photo: "suv",
    chips: ["Petrol backup", "No charger needed"] },
  { type: "car", name: "Hybrid crossover", tag: "Sourced to order", status: "order", cash: "Price on request", weekly: 0, photo: "saloon",
    chips: ["Low fuel use", "Easy to service"] }
];

// Photos (free to use under the Unsplash License). Every vehicle faces right:
// "flip: true" mirrors a photo that faces left. "focus" says which part of the photo to keep.
const PHOTOS = {
  okada:     { id: "1623079399942-368de709ea32", focus: "15% 70%", flip: false, alt: "Electric scooter-style okada parked beside a wall charger" },
  dispatch:  { id: "1610267037558-fc6443c78947", focus: "60% 60%", flip: false, alt: "Black electric okada parked in a courtyard" },
  keke:      { id: "1738555181172-7a26a8d5843e", focus: "50% 60%", flip: false, alt: "Yellow keke parked on the roadside" },
  kekeCargo: { id: "1742282302368-823c94c174ea", focus: "55% 75%", flip: true,  alt: "Black keke parked at the roadside" },
  suv:       { id: "1711921127509-ad697497c7f3", focus: "40% 60%", flip: false, alt: "Silver electric SUV on a gravel road" },
  saloon:    { id: "1657180220872-3cb760683349", focus: "50% 65%", flip: false, alt: "White hybrid crossover parked on a road" }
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
      <div class="listing-art">
        ${photoTag(v.photo, "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 360px")}
        <span class="listing-tag is-${v.status}"><i></i>${v.tag}</span>
      </div>
      <div class="listing-body">
        <h3>${v.name}</h3>
        <ul class="listing-chips">${v.chips.map((c) => `<li>${c}</li>`).join("")}</ul>
        <div class="listing-foot">
          <div class="listing-price">
            <b>${v.cash}</b>
            ${v.weekly && !directOnly ? `<span>or ${naira(v.weekly)} a week</span>` : `<span>${v.weekly ? "Cash price" : "We quote on request"}</span>`}
          </div>
          <a class="ask" target="_blank" rel="noopener" aria-label="Ask about the ${v.name} on WhatsApp"
             href="${whatsapp("Hello Volta, I'm interested in the " + v.name + ".")}">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.2c-3.9 0-7 2.7-7 6.1 0 1.9 1 3.6 2.6 4.7l-.6 2.6 3-1.5c.6.2 1.3.3 2 .3 3.9 0 7-2.7 7-6.1s-3.1-6.1-7-6.1z"/></svg>Ask
          </a>
        </div>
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

// Hero photos and shop-by-type tiles
$$(".shot-photo").forEach((el) => (el.innerHTML = photoTag(el.dataset.photo, "(max-width: 960px) 100vw, 560px")));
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

// ===== Odometer numbers: each digit rolls to its new value =====
function setOdo(el, text) {
  if (!el) return;
  const chars = [...text];
  const isDigit = (c) => c >= "0" && c <= "9";
  const shape = chars.map((c) => (isDigit(c) ? "#" : c)).join("");
  const rebuilt = el.dataset.shape !== shape;
  if (rebuilt) {
    el.innerHTML = '<span class="sr"></span><span class="odo" aria-hidden="true">' + chars.map((c) => isDigit(c)
      ? '<span class="odo-d"><span class="odo-strip">' + "0123456789".split("").map((n) => "<span>" + n + "</span>").join("") + "</span></span>"
      : '<span class="odo-c">' + (c === " " ? "&nbsp;" : c) + "</span>").join("") + "</span>";
    el.dataset.shape = shape;
  }
  el.querySelector(".sr").textContent = text;
  const strips = el.querySelectorAll(".odo-strip");
  const roll = () => {
    let i = 0;
    chars.forEach((c) => { if (isDigit(c)) strips[i++].style.transform = "translateY(-" + Number(c) * 10 + "%)"; });
  };
  rebuilt ? requestAnimationFrame(() => requestAnimationFrame(roll)) : roll();
}

// The cartoon cash beside a total does a little hop when the total changes
function cashHop(el) {
  const art = el && el.parentElement.querySelector(".cash-art");
  if (!art) return;
  art.classList.remove("hop");
  void art.getBoundingClientRect();
  art.classList.add("hop");
}

// Slider fill: how far along the track the thumb is
function setFill(input) {
  const f = (input.value - input.min) / (input.max - input.min);
  input.parentElement.style.setProperty("--f", f);
}

// ===== Savings calculator (home) =====
function updateSavings() {
  const km = Number($("#km").value);
  const petrol = km * PETROL_PER_KM * WORK_DAYS;
  const ev = km * EV_PER_KM * WORK_DAYS;
  setFill($("#km"));
  setOdo($("#km-out"), km + " km");
  $("#petrol-week").textContent = naira(petrol);
  $("#ev-week").textContent = naira(ev);
  setOdo($("#saving-week"), naira(petrol - ev) + " a week");
  cashHop($("#saving-week"));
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
  setFill($("#h-km"));
  setOdo($("#h-km-out"), km + " km");
  $("#h-petrol").textContent = naira(petrol);
  $("#h-ev").textContent = "−" + naira(ev);
  setOdo($("#h-plan"), "−" + naira(plan));
  cashHop($("#h-left"));
  setOdo($("#h-left"), left >= 0 ? naira(left) + " a week" : "−" + naira(-left) + " a week");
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
