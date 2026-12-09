// ===== Settings you can change =====
// Your WhatsApp number, in international format with no "+" or spaces.
// Example: 2348012345678
const WHATSAPP_NUMBER = "2340000000000";

// Vehicles on the site. Change names, prices, labels and the two short features (chips) here.
// price: the cash price in naira (use 0 for "Price on request").
// weekly: the hire payment per week (use 0 if the vehicle is cash or order only).
// status: "in" (in stock), "soon" (arriving) or "order" (sourced to order). chips: two short features.
// The first six show on the home page; every vehicle shows on the Vehicles page.
const VEHICLES = [
  { type: "bike", name: "Volta Okada S", range: 100, status: "in", price: 1350000, weekly: 25000, photo: "okada",
    chips: ["100 km a charge", "Battery swaps"] },
  { type: "bike", name: "Volta Dispatch", status: "in", price: 1450000, weekly: 27000, photo: "dispatch",
    chips: ["Delivery rack", "GPS tracking"] },
  { type: "keke", name: "Volta Keke 3", status: "in", price: 3100000, weekly: 35000, photo: "keke",
    chips: ["3 passengers", "Swappable battery"] },
  { type: "keke", name: "Volta Keke Cargo", status: "soon", price: 3300000, weekly: 38000, photo: "kekeCargo",
    chips: ["Flatbed", "Strong suspension"] },
  { type: "car", name: "Range-extender SUV", status: "order", price: 0, weekly: 0, photo: "suv", photos: ["suv", "suv2", "suv3", "suv4"], range: 200, extender: true,
    chips: ["Petrol backup", "No charger needed"],
    highlights: ["Small petrol engine charges the battery, so you never get stranded", "Plug in at home overnight on a normal socket", "About 1,000 km on a full tank and a full charge", "Powers your home appliances from the car", "Twin screens with navigation and a 360° camera", "Raised ground clearance for Lagos roads"],
    specs: [["Electric range", "About 200 km"], ["Total range, tank and battery", "About 1,000 km"], ["Battery", "40 kWh"], ["Engine", "1.5 L petrol, charges the battery only"], ["Drive", "All-wheel drive, two motors"], ["Home charging", "7 kW AC, about 6 hours from empty"], ["Fast charging", "Up to 70 kW DC"], ["Seats", "5"], ["Boot", "500 L"], ["Wheels", "20″ alloy"]] },
  { type: "car", name: "Hybrid crossover", status: "order", price: 0, weekly: 0, photo: "saloon",
    chips: ["Low fuel use", "Easy to service"] },
  { type: "bike", name: "Volta Okada Lite", range: 80, status: "in", price: 1150000, weekly: 22000, photo: "okadaLite",
    chips: ["80 km a charge", "Light frame"] },
  { type: "bike", name: "Volta Okada Max", range: 140, status: "soon", price: 1650000, weekly: 30000, photo: "okadaMax",
    chips: ["140 km a charge", "Two batteries"] },
  { type: "keke", name: "Volta Keke Plus", status: "in", price: 3450000, weekly: 40000, photo: "kekePlus",
    chips: ["4 passengers", "Longer range"] },
  { type: "car", name: "Compact EV hatchback", status: "order", price: 0, weekly: 0, photo: "hatch",
    chips: ["City size", "Home charging"] },
  { type: "car", name: "Electric saloon", status: "order", price: 0, weekly: 0, photo: "evSaloon",
    chips: ["Long range", "Fast charging"] },
  { type: "car", name: "Electric crossover", status: "order", price: 0, weekly: 0, photo: "evCross",
    chips: ["Raised seating", "Home charging"] }
];
// Each vehicle gets a web address from its name, e.g. vehicle.html?id=volta-okada-s
// Optional: range (km on one charge) shows the trips section; highlights: ["..."] and specs: [["Battery", "84 kWh"], ...] show those sections.
// Optional photo gallery: add  photos: ["key1", "key2", ...]  (keys from PHOTOS below; the first is the main photo).
// Optional 360° view: add  spin: ["url1", "url2", ...]  (photos taken all around the vehicle, in order)
// or  model: "url-of-a-3d-model.glb"  to a vehicle above.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
VEHICLES.forEach((v) => (v.id = slug(v.name)));
// The labels shown on each card for each status. "Arriving January" can be changed here.
const STATUS_TAG = { in: "In stock, Lagos", soon: "Arriving January", order: "Sourced to order" };

// Photos (free to use under the Unsplash License). Every vehicle faces right:
// "flip: true" mirrors a photo that faces left. "focus" says which part of the photo to keep.
const PHOTOS = {
  okada:     { id: "1623079399942-368de709ea32", focus: "15% 70%", flip: false, alt: "Electric scooter-style okada parked beside a wall charger" },
  dispatch:  { id: "1610267037558-fc6443c78947", focus: "60% 60%", flip: false, alt: "Black electric okada parked in a courtyard" },
  keke:      { id: "1738555181172-7a26a8d5843e", focus: "50% 60%", flip: false, alt: "Yellow keke parked on the roadside" },
  kekeCargo: { id: "1742282302368-823c94c174ea", focus: "55% 75%", flip: true,  alt: "Black keke parked at the roadside" },
  suv:       { id: "1711921127509-ad697497c7f3", focus: "40% 60%", flip: false, alt: "Silver electric SUV on a gravel road" },
  saloon:    { id: "1657180220872-3cb760683349", focus: "50% 65%", flip: false, alt: "White hybrid crossover parked on a road" },
  suv2:      { id: "1711921127505-f4a8727329a5", focus: "60% 60%", flip: false, alt: "Silver SUV from the front, on a mountain road" },
  suv3:      { id: "1711921127533-d227262a6705", focus: "50% 75%", flip: false, alt: "Silver SUV parked below a mountain" },
  suv4:      { id: "1711921127489-563c91b5fa35", focus: "35% 80%", flip: false, alt: "Silver SUV in front of autumn trees" },
  okadaLite: { id: "1648204834832-78e68052c04f", focus: "50% 60%", flip: true,  alt: "Black electric scooter parked on a road" },
  okadaMax:  { id: "1607088797610-020db7a14cd5", focus: "50% 60%", flip: false, alt: "Orange and black electric motorcycle on a road" },
  kekePlus:  { id: "1776283925399-4fa4e2b3564d", focus: "50% 60%", flip: false, alt: "Red keke parked on a street" },
  hatch:     { id: "1656199133291-8bd65cc1369f", focus: "50% 60%", flip: false, alt: "Silver electric hatchback parked on a street" },
  evSaloon:  { id: "1786013555557-44cb0269da7f", focus: "55% 60%", flip: false, alt: "Blue electric saloon parked in a field" },
  evCross:   { id: "1770289711977-3f4e1682418b", focus: "50% 60%", flip: false, alt: "Blue electric crossover parked on a driveway" }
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


// ===== Vehicle cards =====
const cashText = (v) => (v.price ? naira(v.price) : "Price on request");
const ASK_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.2c-3.9 0-7 2.7-7 6.1 0 1.9 1 3.6 2.6 4.7l-.6 2.6 3-1.5c.6.2 1.3.3 2 .3 3.9 0 7-2.7 7-6.1s-3.1-6.1-7-6.1z"/></svg>';

const KIND = { bike: "Electric okada", keke: "Electric keke", car: "Car" };
const PIN_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17.5s5.5-5.2 5.5-9.3A5.5 5.5 0 0 0 4.5 8.2c0 4.1 5.5 9.3 5.5 9.3z"/><circle cx="10" cy="8.2" r="2"/></svg>';
const CHIP_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M27 6 L12 27 H22 L19 42 L36 19 H26 Z"/></svg>';

function cardHTML(v, cashOnly) {
  const sub = v.weekly && !cashOnly ? `or ${naira(v.weekly)} a week` : v.price ? "Cash price" : "We quote on request";
  const [badge, place] = STATUS_TAG[v.status].split(", ");
  return `
    <article class="listing">
      <div class="listing-art">
        ${photoTag(v.photo, "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 360px")}
        <div class="listing-badges">
          <span class="badge is-${v.status}">${badge}</span>
          ${v.weekly && !cashOnly ? `<span class="badge is-dark">Hire to own</span>` : ""}
        </div>
        ${place ? `<span class="listing-place">${PIN_ICON}${place}</span>` : ""}
      </div>
      <div class="listing-body">
        <p class="listing-kind">${KIND[v.type]}</p>
        <h3><a class="listing-link" href="vehicle.html?id=${v.id}">${v.name}</a></h3>
        <ul class="listing-chips">${v.chips.map((c) => `<li>${CHIP_ICON}${c}</li>`).join("")}</ul>
        <div class="listing-foot">
          <div class="listing-price"><b>${cashText(v)}</b><span>${sub}</span></div>
          <a class="ask" target="_blank" rel="noopener" aria-label="Ask about the ${v.name} on WhatsApp"
             href="${whatsapp("Hello Volta, I'm interested in the " + v.name + ".")}">Ask</a>
        </div>
      </div>
    </article>`;
}

// Home: the first six vehicles. Volta Direct: okadas and kekes, cash prices.
const listingsEl = $("#listings");
if (listingsEl) {
  const cashOnly = listingsEl.dataset.show === "cash";
  const list = cashOnly ? VEHICLES.filter((v) => v.type !== "car") : VEHICLES.slice(0, 6);
  listingsEl.innerHTML = list.map((v) => cardHTML(v, cashOnly)).join("");
  if ($("#result-count")) $("#result-count").textContent = `Showing ${list.length} of ${VEHICLES.length} vehicles`;
}

// Hero photos and shop-by-type tiles (tiles open the Vehicles page, filtered)
$$(".shot-photo").forEach((el) => (el.innerHTML = photoTag(el.dataset.photo, "(max-width: 960px) 100vw, 560px")));
$$(".type-art").forEach((el) => (el.innerHTML = photoTag(TYPE_PHOTO[el.dataset.art], "(max-width: 640px) 100vw, 380px")));
$$(".type").forEach((t) => t.addEventListener("click", () => { location.href = "vehicles.html?type=" + t.dataset.jump; }));

// Hero search (home): sends the choices to the Vehicles page
let finderMode = "hire";
$$(".tab").forEach((tab) => tab.addEventListener("click", () => {
  $$(".tab").forEach((t) => { t.classList.toggle("is-on", t === tab); t.setAttribute("aria-selected", t === tab); });
  finderMode = tab.dataset.mode;
  $("#f-budget").disabled = finderMode === "buy";
  $("#f-budget-label").textContent = finderMode === "buy" ? "Weekly budget (hire only)" : "Weekly budget";
}));
if ($("#finder")) $("#finder").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = new URLSearchParams();
  if ($("#f-type").value !== "all") q.set("type", $("#f-type").value);
  q.set("pay", finderMode === "buy" ? "cash" : "hire");
  if (finderMode !== "buy" && $("#f-budget").value !== "any") q.set("budget", $("#f-budget").value);
  location.href = "vehicles.html?" + q.toString();
});

// ===== Vehicles page: filters, sorting and pages =====
const shopGrid = $("#shop-grid");
if (shopGrid) {
  const PER_PAGE = 10;
  const BUDGET_ANY = 42000;
  const params = new URLSearchParams(location.search);
  const f = {
    q: params.get("q") || "",
    type: (params.get("type") || "").split(",").filter(Boolean),
    status: (params.get("status") || "").split(",").filter(Boolean),
    pay: params.get("pay") || "any",
    budget: Number(params.get("budget")) || BUDGET_ANY,
    sort: params.get("sort") || "rec",
    page: Number(params.get("page")) || 1
  };
  const LABEL = { bike: "Okada", keke: "Keke", car: "Car", in: "In stock", soon: "Arriving soon", order: "Sourced to order", hire: "Hire to own", cash: "Cash" };

  // Put the starting values into the controls
  $("#q").value = f.q;
  $$('input[name="type"]').forEach((i) => (i.checked = f.type.includes(i.value)));
  $$('input[name="status"]').forEach((i) => (i.checked = f.status.includes(i.value)));
  $$('input[name="pay"]').forEach((i) => (i.checked = i.value === f.pay));
  $("#budget").value = Math.min(BUDGET_ANY, Math.max(20000, f.budget));
  $("#sort").value = f.sort;

  // Show the count beside each checkbox
  $$("[data-count]").forEach((em) => {
    const [k, val] = em.dataset.count.split(":");
    em.textContent = VEHICLES.filter((v) => v[k] === val).length;
  });

  function matches(v) {
    if (f.q && !v.name.toLowerCase().includes(f.q.toLowerCase())) return false;
    if (f.type.length && !f.type.includes(v.type)) return false;
    if (f.status.length && !f.status.includes(v.status)) return false;
    if (f.pay === "hire" && !v.weekly) return false;
    if (f.pay === "cash" && !v.price) return false;
    if (f.budget < BUDGET_ANY && !(v.weekly && v.weekly <= f.budget)) return false;
    return true;
  }
  const SORTS = {
    rec: () => 0,
    "price-asc": (a, b) => (a.price || Infinity) - (b.price || Infinity),
    "price-desc": (a, b) => (b.price || -1) - (a.price || -1),
    weekly: (a, b) => (a.weekly || Infinity) - (b.weekly || Infinity)
  };

  function saveToAddress() {
    const q = new URLSearchParams();
    if (f.q) q.set("q", f.q);
    if (f.type.length) q.set("type", f.type.join(","));
    if (f.status.length) q.set("status", f.status.join(","));
    if (f.pay !== "any") q.set("pay", f.pay);
    if (f.budget < BUDGET_ANY) q.set("budget", f.budget);
    if (f.sort !== "rec") q.set("sort", f.sort);
    if (f.page > 1) q.set("page", f.page);
    const s = q.toString();
    history.replaceState(null, "", s ? "?" + s : location.pathname);
  }

  function render() {
    const list = VEHICLES.filter(matches).sort(SORTS[f.sort]);
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    f.page = Math.min(Math.max(1, f.page), pages);
    const start = (f.page - 1) * PER_PAGE;
    const shown = list.slice(start, start + PER_PAGE);

    // Slider readout and fill
    setFill($("#budget"));
    $("#budget-out").textContent = f.budget < BUDGET_ANY ? naira(f.budget) : "Any amount";

    // Count
    $("#shop-total").textContent = list.length;
    $("#shop-count").textContent = (list.length === 1 ? "vehicle" : "vehicles") +
      (pages > 1 ? `, showing ${start + 1}–${start + shown.length}` : "");
    $("#apply-filters").textContent = `Show ${list.length} ${list.length === 1 ? "vehicle" : "vehicles"}`;

    // "All" pills and the applied count in the dark header
    $$("[data-all]").forEach((b) => b.classList.toggle("is-on", !f[b.dataset.all].length));
    const applied = (f.q ? 1 : 0) + f.type.length + f.status.length + (f.pay !== "any" ? 1 : 0) + (f.budget < BUDGET_ANY ? 1 : 0);
    $("#filters-state").textContent = applied ? `${applied} applied` : "None applied";
    $("#clear-filters").hidden = !applied;
    $("#filters-state").hidden = !!applied;

    // Active filter pills
    const pills = [];
    if (f.q) pills.push(["q", "", `“${f.q}”`]);
    f.type.forEach((v) => pills.push(["type", v, LABEL[v]]));
    f.status.forEach((v) => pills.push(["status", v, LABEL[v]]));
    if (f.pay !== "any") pills.push(["pay", "", LABEL[f.pay]]);
    if (f.budget < BUDGET_ANY) pills.push(["budget", "", `Up to ${naira(f.budget)} a week`]);
    $("#active-filters").innerHTML = pills.map(([k, v, label]) =>
      `<button type="button" class="pill-x" data-k="${k}" data-v="${v}" aria-label="Remove filter: ${label}">${label}<span aria-hidden="true">×</span></button>`).join("");

    // Cards
    shopGrid.innerHTML = shown.length ? shown.map((v) => cardHTML(v, f.pay === "cash")).join("")
      : `<div class="empty"><h3>No vehicles match these filters</h3><p class="muted">Remove a filter, or message us and we’ll find one for you.</p><button type="button" class="btn btn-outline btn-small" data-clear>Clear all filters</button></div>`;

    // Pages
    const pager = $("#pager");
    if (pages < 2) { pager.innerHTML = ""; }
    else {
      let html = `<button type="button" class="pg pg-step" data-page="${f.page - 1}" ${f.page === 1 ? "disabled" : ""} aria-label="Previous page">‹</button>`;
      for (let p = 1; p <= pages; p++) html += `<button type="button" class="pg${p === f.page ? " is-on" : ""}" data-page="${p}" ${p === f.page ? 'aria-current="page"' : ""}>${p}</button>`;
      html += `<button type="button" class="pg pg-step" data-page="${f.page + 1}" ${f.page === pages ? "disabled" : ""} aria-label="Next page">›</button>`;
      pager.innerHTML = html;
    }
    saveToAddress();
  }

  function update(resetPage = true) { if (resetPage) f.page = 1; render(); }

  $("#q").addEventListener("input", (e) => { f.q = e.target.value.trim(); update(); });
  $$('input[name="type"]').forEach((i) => i.addEventListener("change", () => {
    f.type = [...$$('input[name="type"]:checked')].map((x) => x.value); update();
  }));
  $$('input[name="status"]').forEach((i) => i.addEventListener("change", () => {
    f.status = [...$$('input[name="status"]:checked')].map((x) => x.value); update();
  }));
  $$('input[name="pay"]').forEach((i) => i.addEventListener("change", () => { f.pay = i.value; update(); }));
  $("#budget").addEventListener("input", (e) => { f.budget = Number(e.target.value); update(); });
  $("#sort").addEventListener("change", (e) => { f.sort = e.target.value; update(); });

  function clearAll() {
    Object.assign(f, { q: "", type: [], status: [], pay: "any", budget: BUDGET_ANY, page: 1 });
    $("#q").value = "";
    $$('.filters input[type="checkbox"]').forEach((i) => (i.checked = false));
    $$('input[name="pay"]').forEach((i) => (i.checked = i.value === "any"));
    $("#budget").value = BUDGET_ANY;
    render();
  }
  $("#clear-filters").addEventListener("click", clearAll);
  $$("[data-all]").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.all;
    f[k] = [];
    $$(`input[name="${k}"]`).forEach((i) => (i.checked = false));
    update();
  }));
  shopGrid.addEventListener("click", (e) => { if (e.target.closest("[data-clear]")) clearAll(); });

  $("#active-filters").addEventListener("click", (e) => {
    const b = e.target.closest(".pill-x"); if (!b) return;
    const { k, v } = b.dataset;
    if (k === "q") { f.q = ""; $("#q").value = ""; }
    if (k === "type" || k === "status") { f[k] = f[k].filter((x) => x !== v); $$(`input[name="${k}"][value="${v}"]`).forEach((i) => (i.checked = false)); }
    if (k === "pay") { f.pay = "any"; $$('input[name="pay"]').forEach((i) => (i.checked = i.value === "any")); }
    if (k === "budget") { f.budget = BUDGET_ANY; $("#budget").value = BUDGET_ANY; }
    update();
  });

  $("#pager").addEventListener("click", (e) => {
    const b = e.target.closest("[data-page]"); if (!b || b.disabled) return;
    f.page = Number(b.dataset.page); render();
    $(".results").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Filters open as a full-screen sheet on phones
  const panel = $("#filters");
  const openPanel = (open) => { panel.classList.toggle("open", open); document.body.classList.toggle("no-scroll", open); };
  $("#open-filters").addEventListener("click", () => openPanel(true));
  $("#close-filters").addEventListener("click", () => openPanel(false));
  $("#apply-filters").addEventListener("click", () => openPanel(false));

  render();
}

// ===== Vehicle page (vehicle.html?id=...) =====
const pdpEl = $("#pdp");
if (pdpEl) {
  const id = new URLSearchParams(location.search).get("id");
  const v = VEHICLES.find((x) => x.id === id);
  if (!v) { location.replace("vehicles.html"); }
  else {
    const [badge, place] = STATUS_TAG[v.status].split(", ");
    const sub = v.weekly ? `or ${naira(v.weekly)} a week` : v.price ? "Cash price" : "We quote on request";
    document.title = `${v.name} | Volta`;
    $("#pdp-name").textContent = v.name;
    $("#pdp-subline").textContent = [KIND[v.type], ...v.chips].join(" · ");
    $("#pdp-tags").innerHTML = `<span class="badge is-${v.status}">${badge}</span>` + (v.weekly ? `<span class="badge is-dark">Hire to own</span>` : "") +
      (place ? `<span class="pdp-place">${PIN_ICON}${place}</span>` : "");
    $("#pdp-price").textContent = cashText(v);
    $("#pdp-sub").textContent = sub;
    $("#pdp-flag").textContent = v.weekly ? "Hire to own" : v.price ? "Cash" : "Sourced to order";
    const ask = whatsapp("Hello Volta, I'm interested in the " + v.name + ".");
    $("#pdp-ask").href = ask; $("#bar-ask").href = ask;
    $("#bar-price").textContent = cashText(v); $("#bar-sub").textContent = sub;
    $("#pdp-test").href = whatsapp("Hello Volta, I'd like to book a test drive of the " + v.name + ".");
    const plan = { bike: { deposit: 100000, weeks: 78 }, keke: { deposit: 250000, weeks: 104 } }[v.type];
    const noun = { bike: "okada", keke: "keke", car: "car" }[v.type];

    // Main button: hire, cash order or a quote
    const second = $("#pdp-second");
    if (v.weekly) { second.textContent = "Apply to hire"; second.href = "hire.html#apply"; $("#pdp-ctanote").textContent = plan ? `${naira(plan.deposit)} deposit, then ${naira(v.weekly)} a week.` : ""; }
    else if (v.price) { second.textContent = "Order for cash"; second.href = "direct.html#order"; $("#pdp-ctanote").textContent = "We inspect it, ship it, clear it and register it for you."; }
    else { second.textContent = "Request a quote"; second.href = "connect.html#quote"; $("#pdp-ctanote").textContent = "We send you offers in about one week."; }

    // Battery health line (in-stock vehicles have been tested)
    const tested = v.status === "in";
    const health = v.battery || 100;
    if (tested) { $("#batt-row").hidden = false; $("#batt-row-val").textContent = health + "%"; $("#batt-row-fill").style.width = health + "%"; }

    // Promises
    const ticks = ["Free delivery in Lagos, Abuja and Port Harcourt", "7 days to return it, for any reason"];
    if (v.weekly) ticks.push("Battery swaps and servicing included while you pay");
    $("#pdp-ticks").innerHTML = ticks.map((x) => `<li>${x}</li>`).join("");

    // Key numbers
    let stats;
    if (v.weekly && plan) stats = [[naira(v.weekly), "Weekly hire payment"], [naira(plan.deposit), "Deposit"], [`${plan.weeks} weeks`, "Then it’s yours"], [v.range ? `${v.range} km` : "Included", v.range ? "On one charge" : "Battery swaps and servicing"]];
    else if (v.price) stats = [[cashText(v), "Cash price"], [badge, place || "Availability"], ["Cash", "How you pay"]];
    else stats = [["Sourced to order", "Availability"], ["On request", "Price"], ["Volta Connect", "Sourced by"]];
    $("#pdp-stats").innerHTML = stats.map(([val, label]) => `<div><dd>${val}</dd><dt>${label}</dt></div>`).join("");

    // ----- What it costs to run -----
    const isCar = v.type === "car";
    const km = $("#cost-km");
    if (!isCar) { km.min = 500; km.max = 7500; km.value = 3000; $("#cost-min").textContent = "500 km"; $("#cost-max").textContent = "7,500 km"; }
    $("#cost-intro").textContent = isCar ? "Charging at home costs a fraction of petrol. Move the slider to match how much you drive."
      : "Charging costs a fraction of petrol. Move the slider to match how much you ride.";
    $("#cost-petrol-label").textContent = noun;
    if (!isCar) { document.querySelector(".cost-slider .frow span").textContent = "Distance you ride a month"; km.setAttribute("aria-label", "Distance you ride a month"); }
    $("#cost-ev-label").textContent = isCar ? "This car, charged at home" : `This ${noun}, on electric`;
    $("#cost-basis").textContent = isCar
      ? "Based on Band A grid power, 21 kWh per 100 km for the electric car, and a petrol car using 9.5 L per 100 km."
      : "Based on Nigeria’s Pi-CNG & EV office estimate: ₦22,500 of petrol against ₦4,500 of charging for 200 km, at ₦950 a litre and ₦209 a kWh.";
    function updateCosts() {
      const d = Number(km.value), kwh = Number($("#price-kwh").value) || 209, litre = Number($("#price-litre").value) || 950;
      const petrolKm = isCar ? 9.5 / 100 * litre : 112.5 * litre / 950;
      const evKm = isCar ? 21 / 100 * kwh : 22.5 * kwh / 209;
      const petrol = d * petrolKm, ev = d * evKm, save = Math.max(0, petrol - ev);
      setFill(km);
      $("#cost-km-out").textContent = d.toLocaleString("en-NG") + " km";
      $("#cost-petrol").textContent = naira(petrol) + " / month";
      $("#cost-ev").textContent = naira(ev) + " / month";
      setOdo($("#cost-save"), naira(save));
      $("#cost-year").textContent = naira(save * 12);
    }
    [km, $("#price-kwh"), $("#price-litre")].forEach((el) => el.addEventListener("input", updateCosts));
    updateCosts();

    // ----- Range for the trips you make -----
    if (v.range) {
      $("#sec-range").hidden = false;
      $("#range-intro").textContent = `About ${v.range} km on a full charge in everyday ${isCar ? "driving with the AC on" : "riding"}, ${tested ? `for this ${noun}’s ${health}% battery` : "on electric power alone"}. ${isCar ? "Most owners top up at home overnight." : "Swap batteries at the Volta hub in a few minutes."}`;
      // Cars: trips between cities. Okadas and kekes: everyday runs across town.
      const TRIPS = isCar ? {
        "Lagos": [["Lagos", "Abeokuta", 81], ["Lagos", "Ibadan", 128], ["Lagos", "Ijebu-Ode", 110], ["Lagos", "Benin City", 316]],
        "Abuja": [["Abuja", "Keffi", 55], ["Abuja", "Minna", 150], ["Abuja", "Kaduna", 190], ["Abuja", "Jos", 290]],
        "Port Harcourt": [["Port Harcourt", "Aba", 65], ["Port Harcourt", "Owerri", 95], ["Port Harcourt", "Uyo", 135], ["Port Harcourt", "Enugu", 250]]
      } : {
        "Lagos": [["Yaba", "Lekki Phase 1", 22], ["Ikeja", "Victoria Island", 24], ["Ikorodu", "CMS", 38], ["Agege", "Ajah", 52]],
        "Abuja": [["Nyanya", "Central Area", 18], ["Kubwa", "Wuse", 21], ["Lugbe", "Maitama", 24], ["Gwagwalada", "Garki", 50]],
        "Port Harcourt": [["Rumuokoro", "Mile One", 9], ["Choba", "Trans-Amadi", 18], ["Eleme", "Borokiri", 26], ["Oyigbo", "GRA", 28]]
      };
      const ARROW = '<svg class="trip-arrow" viewBox="0 0 40 10" aria-hidden="true"><circle cx="3" cy="5" r="2.2"/><path d="M8 5h26M31 2l4 3-4 3"/></svg>';
      const showTrips = (city) => {
        $$(".city-tab").forEach((b) => { const on = b.dataset.city === city; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
        $("#trips").innerHTML = TRIPS[city].map(([from, to, d]) => {
          const [msg, cls] = d * 2 <= v.range ? ["There and back on one charge", "ok"] : d <= v.range ? ["One way, charge to return", ""] : v.extender ? ["Petrol engine takes over on the way", ""] : ["Needs a charge on the way", "warn"];
          return `<li><span class="trip-from">${from}</span>${ARROW}<span class="trip-to">${to}</span><span class="trip-km">${d} km</span><span class="trip-msg ${cls}">${msg}</span></li>`;
        }).join("");
      };
      $$(".city-tab").forEach((b) => b.addEventListener("click", () => showTrips(b.dataset.city)));
      showTrips("Lagos");
    }

    // ----- Checked before it's listed -----
    $("#health-big").textContent = tested ? health + "%" : "Before handover";
    $("#health-fill").style.width = (tested ? health : 0) + "%";
    $("#health-note").textContent = tested ? "Battery health, tested 20 Nov 2026" : "Battery health is tested when it arrives in Lagos";
    $("#sec-check").classList.toggle("untested", !tested);
    const checks = [["Battery capacity test", `${health}% of new`], ["150-point inspection", "Passed"], ["Import and customs papers", "Verified"], ["VIN and service history", "Clean"], ["Accident or flood history", "None"]];
    $("#check-rows").innerHTML = checks.map(([k, val]) => `<div><dt>${k}</dt><dd>${tested ? val : "Checked when it arrives"}</dd></div>`).join("");
    $("#report-link").textContent = tested ? "Read the inspection report" : "Ask for the report when it arrives";
    $("#report-link").href = whatsapp("Hello Volta, please send me the inspection report for the " + v.name + ".");

    // ----- Highlights and full specifications -----
    if (v.highlights && v.highlights.length) { $("#sec-highlights").hidden = false; $("#highlights").innerHTML = v.highlights.map((x) => `<li>${x}</li>`).join(""); }
    if (v.specs && v.specs.length) { $("#sec-specs").hidden = false; $("#specs").innerHTML = v.specs.map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join(""); }

    // ----- Financing -----
    if (v.price) {
      $("#sec-finance").hidden = false;
      let months = 24;
      const down = $("#fin-down");
      const monthly = (pct, m) => { const P = v.price * (1 - pct / 100), r = 0.30 / 12; return P * r / (1 - Math.pow(1 + r, -m)); };
      function updateFin() {
        const pct = Number(down.value);
        setFill(down);
        $("#fin-down-out").innerHTML = `${naira(v.price * pct / 100)} <span>· ${pct}%</span>`;
        setOdo($("#fin-month"), naira(monthly(pct, months)));
        $("#pdp-from").hidden = false;
        $("#pdp-from").innerHTML = `From <b>${naira(monthly(pct, months))}</b>/mo · ${pct}% down <span aria-hidden="true">›</span>`;
      }
      down.addEventListener("input", updateFin);
      $$(".term").forEach((b) => b.addEventListener("click", () => {
        months = Number(b.dataset.m);
        $$(".term").forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", x === b); });
        updateFin();
      }));
      $("#fin-qualify").href = whatsapp("Hello Volta, I'd like to check what financing I qualify for on the " + v.name + ".");
      updateFin();
    }

    // More like this: same type first
    const more = VEHICLES.filter((x) => x !== v && x.type === v.type).concat(VEHICLES.filter((x) => x !== v && x.type !== v.type)).slice(0, 3);
    $("#pdp-more").innerHTML = more.map((x) => cardHTML(x, false)).join("");

    // Price bar along the bottom once the price card has scrolled away
    const bar = $("#buy-bar");
    new IntersectionObserver(([en]) => {
      const on = !en.isIntersecting && en.boundingClientRect.top < 0;
      bar.classList.toggle("on", on); bar.setAttribute("aria-hidden", !on); $("#bar-ask").tabIndex = on ? 0 : -1;
    }).observe($("#pdp-card"));

    // Full screen
    $("#v-full").addEventListener("click", () => {
      const el = $("#viewer");
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen();
    });

    // ----- Viewer: Photos and 360° view -----
    const stage = $("#viewer-stage");
    const p = PHOTOS[v.photo];
    const gallery = (v.photos && v.photos.length ? v.photos : [v.photo]).filter((k) => PHOTOS[k]);
    const has360 = !!(v.model || (v.spin && v.spin.length > 1));
    let g = 0, spinTimer = null;
    const big = (key) => photoTag(key, "(max-width: 960px) 100vw, 760px").replace('loading="lazy"', 'loading="eager"');
    const showEls = (ids, on) => ids.forEach((x) => ($(x).hidden = !on));

    $("#photo-count").textContent = gallery.length > 1 ? gallery.length : "";
    $("#thumbs").innerHTML = gallery.map((k, n) =>
      `<button type="button" class="thumb${n === 0 ? " is-on" : ""}" data-n="${n}" aria-label="Photo ${n + 1} of ${gallery.length}">${photoTag(k, "120px")}</button>`).join("");

    function showPhoto(n) {
      g = (n + gallery.length) % gallery.length;
      stage.innerHTML = big(gallery[g]);
      $("#gal-count").textContent = `${g + 1} / ${gallery.length}`;
      $$(".thumb").forEach((b, i) => b.classList.toggle("is-on", i === g));
    }
    $("#gal-prev").addEventListener("click", () => showPhoto(g - 1));
    $("#gal-next").addEventListener("click", () => showPhoto(g + 1));
    $("#thumbs").addEventListener("click", (e) => { const b = e.target.closest(".thumb"); if (b) showPhoto(Number(b.dataset.n)); });

    function show360() {
      if (v.model) {
        if (!customElements.get("model-viewer")) {
          const s = document.createElement("script");
          s.type = "module";
          s.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js";
          document.head.appendChild(s);
        }
        stage.innerHTML = `<model-viewer src="${v.model}" alt="${p.alt}, 3D model" camera-controls auto-rotate auto-rotate-delay="0" rotation-per-second="24deg" interaction-prompt="none" touch-action="pan-y" shadow-intensity="1" camera-orbit="35deg 75deg auto"></model-viewer>`;
        showEls(["#viewer-hint"], true);
      } else if (has360) {
        const frames = v.spin;
        let i = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        stage.innerHTML = `<img class="spin-img" alt="${p.alt}, 360° view" draggable="false" src="${frames[0]}">`;
        frames.forEach((src) => { const im = new Image(); im.src = src; });
        const img = stage.querySelector("img");
        const show = (n) => { i = (n + frames.length) % frames.length; img.src = frames[i]; };
        const setPlay = (on) => {
          playing = on; $("#v-play").textContent = on ? "Pause" : "Play"; $("#v-play").setAttribute("aria-pressed", on);
          clearInterval(spinTimer); if (on) spinTimer = setInterval(() => show(i + 1), 90);
        };
        let startX = null, startI = 0;
        stage.onpointerdown = (e) => { if (!stage.querySelector(".spin-img")) return; startX = e.clientX; startI = i; setPlay(false); stage.setPointerCapture(e.pointerId); stage.classList.add("grabbing"); };
        stage.onpointermove = (e) => { if (startX !== null) show(startI - Math.round((e.clientX - startX) / 8)); };
        stage.onpointerup = stage.onpointercancel = () => { startX = null; stage.classList.remove("grabbing"); };
        stage.tabIndex = 0;
        stage.onkeydown = (e) => {
          if (!stage.querySelector(".spin-img")) return;
          if (e.key === "ArrowLeft") { setPlay(false); show(i - 1); e.preventDefault(); }
          if (e.key === "ArrowRight") { setPlay(false); show(i + 1); e.preventDefault(); }
        };
        $("#v-left").onclick = () => { setPlay(false); show(i - 1); };
        $("#v-right").onclick = () => { setPlay(false); show(i + 1); };
        $("#v-play").onclick = () => setPlay(!playing);
        showEls(["#viewer-hint", "#viewer-bar"], true);
        setPlay(playing);
      } else {
        // No 360° set yet
        stage.innerHTML = `<div class="v-empty">
          <span class="v-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12a9 4 0 0 0 18 0"/><path d="M21 12a9 4 0 0 0-14-3.3"/><path d="M7 5.5v3.4h3.4"/></svg></span>
          <h3>360° view coming soon</h3>
          <p>We’re photographing this vehicle all the way round. Until then, ask us on WhatsApp for a walk-around video.</p>
          <a class="btn btn-outline btn-small" target="_blank" rel="noopener" href="${whatsapp("Hello Volta, please send me a walk-around video of the " + v.name + ".")}">Ask for a video</a>
        </div>`;
      }
    }

    function setTab(which) {
      const photos = which === "photos";
      $("#tab-photos").classList.toggle("is-on", photos); $("#tab-photos").setAttribute("aria-selected", photos);
      $("#tab-360").classList.toggle("is-on", !photos); $("#tab-360").setAttribute("aria-selected", !photos);
      clearInterval(spinTimer); stage.tabIndex = -1;
      showEls(["#viewer-hint", "#viewer-bar"], false);
      showEls(["#gal-prev", "#gal-next", "#gal-count", "#thumbs"], photos && gallery.length > 1);
      if (photos) showPhoto(g); else show360();
    }
    $("#tab-photos").addEventListener("click", () => setTab("photos"));
    $("#tab-360").addEventListener("click", () => setTab("360"));
    setTab(new URLSearchParams(location.search).get("view") === "360" ? "360" : "photos");
  }
}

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
    .map((v) => `<option>${v.name} (${cashText(v)})</option>`).join("");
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
