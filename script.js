const vehicles = [
  {name:"Volkswagen Amarok 2.0 CD TDI 140 CV Trendline",year:"2022",km:"180.000 km",price:"$31.000.000",category:"Pickups",photos:["amarok-20-trendline-2022-01.jpeg","amarok-20-trendline-2022-02.jpeg","amarok-20-trendline-2022-03.jpeg"]},
  {name:"Ford Ranger V6 XLS",year:"2026",km:"95,8 km",price:"$75.000.000",category:"Pickups",note:"Patentada · Llantas V6 Limited Plus",photos:["ranger-v6-xls-01.jpeg","ranger-v6-xls-02.jpeg","ranger-v6-xls-03.jpeg"]},
  {name:"Ford Ranger 3.0 CD 4x4 Limited+ AT 250 CV",year:"2024",km:"46.000 km",price:"USD 45.000",category:"Pickups",photos:["ranger-30-01.jpeg","ranger-30-02.jpeg","ranger-30-03.jpeg"]},
  {name:"BMW X6 3.0 xDrive 35i Pure Extravagance",year:"2018",km:"130.000 km",price:"USD 65.000",category:"Autos",photos:["bmw-x6-01.jpeg","bmw-x6-02.jpeg","bmw-x6-03.jpeg","bmw-x6-04.jpeg"]},
  {name:"Porsche Panamera Turbo",year:"2012",km:"57.000 km",price:"USD 180.000",category:"Autos",photos:["porsche-panamera-01.jpeg","porsche-panamera-02.jpeg","porsche-panamera-03.jpeg"]},
  {name:"Chevrolet S10 2.8 LS CD TDCI 200 CV 4x2",year:"2023",km:"38.000 km",price:"$37.000.000",category:"Pickups",photos:["chevrolet-s10-01.jpeg","chevrolet-s10-02.jpeg","chevrolet-s10-03.jpeg"]},
  {name:"Ford Ranger V6 Limited Plus",year:"2025",km:"400 km",price:"USD 59.000",category:"Pickups",photos:["ranger-v6-limited-01.jpeg","ranger-v6-limited-02.jpeg","ranger-v6-limited-03.jpeg"]},
  {name:"BMW 320i Sport",year:"2017",km:"95.000 km",price:"USD 26.500",category:"Autos",photos:["bmw-320i-sport-2017-01.jpg","bmw-320i-sport-2017-02.jpg","bmw-320i-sport-2017-03.png"]},
  {name:"Ford Territory 1.5 GTDI Trend Híbrida DHT",year:"2026",km:"700 km",price:"$55.000.000",category:"Autos",photos:["ford-territory-01.jpeg","ford-territory-02.jpeg","ford-territory-03.jpeg"]},
  {name:"Ford Everest 2.3 GTDI EcoBoost Titanium 4x4 AT",year:"2026",km:"7.500 km",price:"$90.000.000",category:"Autos",photos:["ford-everest-2026-01.jpg","ford-everest-2026-02.jpg","ford-everest-2026-03.jpg"]},
  {name:"Ford Ranger Raptor",year:"2025",km:"16.000 km",price:"USD 74.000",category:"Pickups",photos:["ranger-raptor-2025-01.jpeg","ranger-raptor-2025-02.jpeg","ranger-raptor-2025-03.jpeg"]},
  {name:"Chery Tiggo 7 Pro Hybrid",year:"2026",km:"5.000 km",price:"$46.000.000",category:"Autos",photos:["chery-tiggo-7-pro-01.jpeg","chery-tiggo-7-pro-02.jpeg","chery-tiggo-7-pro-03.jpeg"]},
  {name:"BYD Dolphin Mini GS",year:"2026",km:"50 km",price:"USD 26.000",category:"Autos",note:"+ Patentamiento",photos:["byd-dolphin-mini-gs-01.jpg","byd-dolphin-mini-gs-02.jpg","byd-dolphin-mini-gs-03.jpg"]},
  {name:"Porsche Cayenne",year:"2019",km:"47.000 km",price:"USD 95.000",category:"Autos",photos:["porsche-cayenne-2019-01.jpeg","porsche-cayenne-2019-02.jpeg","porsche-cayenne-2019-03.jpeg"]},
  {name:"Mercedes-Benz Clase GLE Sport 4Matic",year:"2019",km:"116.000 km",price:"USD 70.000",category:"Autos",photos:["mercedes-gle-sport-2019-01.jpeg","mercedes-gle-sport-2019-02.jpeg","mercedes-gle-sport-2019-03.jpeg"]},
  {name:"Ford Ranger V6 Limited+",year:"2023",km:"55.000 km",price:"USD 42.000",category:"Pickups",photos:["ford-ranger-v6-limited-2023-01.jpeg","ford-ranger-v6-limited-2023-02.jpeg","ford-ranger-v6-limited-2023-03.jpeg"]},
  {name:"Volkswagen Amarok Comfortline 4x4 Automática V6 3.0L 258 CV",year:"2018",km:"151.000 km",price:"$38.000.000",category:"Pickups",photos:["amarok-v6-comfortline-2018-01.jpeg","amarok-v6-comfortline-2018-02.jpeg","amarok-v6-comfortline-2018-03.jpeg"]},
  {name:"Volkswagen Up! 1.0 MPI",year:"2015",km:"140.000 km",price:"$13.000.000",category:"Autos",photos:["volkswagen-up-2015-01.jpeg","volkswagen-up-2015-02.jpeg","volkswagen-up-2015-03.jpeg"]},
  {name:"Chevrolet Tracker LT 1.2 Turbo A/T",year:"2026",km:"14.500 km",price:"$35.000.000",category:"Autos",photos:["chevrolet-tracker-2026-01.jpeg","chevrolet-tracker-2026-02.jpeg","chevrolet-tracker-2026-03.jpeg"]},
  {name:"Peugeot 308 Feline HDI",year:"2013",km:"170.000 km",price:"$13.000.000",category:"Autos",photos:["peugeot-308-feline-hdi-2013-01.jpeg","peugeot-308-feline-hdi-2013-02.jpeg","peugeot-308-feline-hdi-2013-03.jpeg","peugeot-308-feline-hdi-2013-04.jpeg"]},
  {name:"Volkswagen Amarok 2.0L TDI 140 CV 4x2 348",year:"2016",km:"173.000 km",price:"$26.000.000",category:"Pickups",photos:["amarok-20-tdi-2016-01.jpeg","amarok-20-tdi-2016-02.jpeg","amarok-20-tdi-2016-03.jpeg","amarok-20-tdi-2016-04.jpeg"]},
  {name:"Renault Kangoo Confort DCI 2PLC",year:"2015",km:"160.000 km",price:"$13.000.000",category:"Utilitarios",photos:["renault-kangoo-2015-01.jpeg","renault-kangoo-2015-02.jpeg","renault-kangoo-2015-03.jpeg"]},
  {name:"Ford Maverick Tremor 2.0L 4WD",year:"2025",km:"13.000 km",price:"USD 42.000",category:"Pickups",photos:["ford-maverick-tremor-2025-01.jpeg","ford-maverick-tremor-2025-02.jpeg","ford-maverick-tremor-2025-03.jpeg"]},
  {name:"BMW 118i Sport",year:"2018",km:"116.000 km",price:"USD 26.000",category:"Autos",photos:["bmw-118i-sport-2018-01.jpeg","bmw-118i-sport-2018-02.jpeg","bmw-118i-sport-2018-03.jpeg"]},
  {name:"Mini Cooper S",year:"2013",km:"100.000 km",price:"USD 16.000",category:"Autos",photos:["mini-cooper-s-2013-01.jpeg","mini-cooper-s-2013-02.jpeg","mini-cooper-s-2013-03.jpeg"]},
  {name:"Volkswagen Polo 1.6 MSI Track",year:"2026",km:"0 km",price:"$35.000.000",category:"Autos",photos:["volkswagen-polo-track-2026-01.jpeg","volkswagen-polo-track-2026-02.jpeg","volkswagen-polo-track-2026-03.jpeg"]},
  {name:"Volkswagen Tiguan 1.4 TSI DSG",year:"2018",km:"86.000 km",price:"USD 20.000",category:"Autos",photos:["volkswagen-tiguan-2018-01.jpeg","volkswagen-tiguan-2018-02.jpeg","volkswagen-tiguan-2018-03.jpeg"]}
];

const categories = ["Todos", "Autos", "Pickups", "Utilitarios", "Motos"];
const whatsapp = "https://wa.me/543512360132";
let selectedCategory = "Todos";
let query = "";
let galleryVehicle = null;
let galleryPhoto = 0;

const grid = document.querySelector("#vehicleGrid");
const count = document.querySelector("#resultCount");
const empty = document.querySelector("#emptyState");
const filterBox = document.querySelector("#filters");
const searchInput = document.querySelector("#searchInput");
const gallery = document.querySelector("#gallery");

function asset(name) { return `assets/${name}`; }
function escapeHtml(value) { return value.replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[char]); }

function renderFilters() {
  filterBox.innerHTML = categories.map(category => `<button class="${category === selectedCategory ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
  filterBox.querySelectorAll("button").forEach(button => button.addEventListener("click", () => { selectedCategory = button.dataset.category; renderFilters(); renderVehicles(); }));
}

function renderVehicles() {
  const normalized = query.trim().toLowerCase();
  const filtered = vehicles.filter(vehicle => (selectedCategory === "Todos" || vehicle.category === selectedCategory) && vehicle.name.toLowerCase().includes(normalized));
  count.textContent = `${filtered.length} unidades`;
  empty.hidden = filtered.length !== 0;
  grid.innerHTML = filtered.map(vehicle => {
    const message = encodeURIComponent(`Hola, quiero consultar por ${vehicle.name} ${vehicle.year}.`);
    return `<article class="vehicle"><button class="vehiclePhoto" data-name="${escapeHtml(vehicle.name)}" data-year="${vehicle.year}" aria-label="Ver fotos de ${escapeHtml(vehicle.name)}"><img src="${asset(vehicle.photos[0])}" alt="${escapeHtml(vehicle.name)}, vista exterior"><span class="categoryTag">${vehicle.category}</span><span class="photoCount">▣ ${vehicle.photos.length} fotos</span></button><div class="vehicleInfo"><div class="vehicleTitle"><h3>${escapeHtml(vehicle.name)}</h3><span class="year">${vehicle.year}</span></div><div class="specs"><span>${vehicle.km}</span>${vehicle.note ? `<span>${escapeHtml(vehicle.note)}</span>` : ""}</div><div class="priceRow"><strong>${vehicle.price}</strong><a href="${whatsapp}?text=${message}" target="_blank" rel="noreferrer" aria-label="Consultar por ${escapeHtml(vehicle.name)}">→</a></div></div></article>`;
  }).join("");
  grid.querySelectorAll(".vehiclePhoto").forEach(button => button.addEventListener("click", () => openGallery(vehicles.find(vehicle => vehicle.name === button.dataset.name && vehicle.year === button.dataset.year))));
}

function openGallery(vehicle) { galleryVehicle = vehicle; galleryPhoto = 0; renderGallery(); gallery.hidden = false; document.body.classList.add("noScroll"); }
function closeGallery() { gallery.hidden = true; document.body.classList.remove("noScroll"); galleryVehicle = null; }
function renderGallery() {
  document.querySelector("#galleryImage").src = asset(galleryVehicle.photos[galleryPhoto]);
  document.querySelector("#galleryImage").alt = `${galleryVehicle.name}, foto ${galleryPhoto + 1}`;
  document.querySelector("#galleryCounter").textContent = `${galleryPhoto + 1} / ${galleryVehicle.photos.length}`;
  document.querySelector("#galleryTitle").textContent = galleryVehicle.name;
  document.querySelector("#galleryThumbs").innerHTML = galleryVehicle.photos.map((photo, index) => `<button class="${index === galleryPhoto ? "selected" : ""}" data-photo="${index}" aria-label="Ver foto ${index + 1}"><img src="${asset(photo)}" alt=""></button>`).join("");
  document.querySelectorAll("#galleryThumbs button").forEach(button => button.addEventListener("click", () => { galleryPhoto = Number(button.dataset.photo); renderGallery(); }));
}

searchInput.addEventListener("input", event => { query = event.target.value; renderVehicles(); });
document.querySelector("#galleryClose").addEventListener("click", closeGallery);
gallery.addEventListener("click", event => { if (event.target === gallery) closeGallery(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !gallery.hidden) closeGallery(); });
renderFilters();
renderVehicles();
