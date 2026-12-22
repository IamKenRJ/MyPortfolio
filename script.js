/* ===== PROJECT DATA =====
   To add a project, copy one object, paste it into the array and edit it.
   images: files inside assets/. The first one is the card cover.
   categories: must match names in FILTERS. */
const projects = [
  {
    title: "Fast Food Restaurant HVAC & CFD Analysis",
    categories: ["AutoCAD 2D/3D", "Autodesk CFD"],
    software: "Autodesk AutoCAD 2022, Autodesk CFD 2024",
    summary: "CAD model and airflow study of a burger shop in Siniloan, Laguna.",
    description: "3D isometric CAD model of a burger shop in Siniloan, Laguna, paired with comparative CFD airflow and temperature simulations across three air-conditioning placement scenarios.",
    parameters: ["Scenario 1: rear-mounted AC", "Scenario 2: entrance-mounted AC", "Scenario 3: dual side-mounted AC units", "Evaluated: velocity magnitude and comfort temperature distribution"],
    images: ["fast-food-cfd.png", "fast-food-isometric.png", "fast-food-temperature.png"]
  },
  {
    title: "Modular Pumping Station & Laboratory Piping Plan (Sheets A1–A3)",
    categories: ["AutoCAD 2D/3D", "Piping & Lab"],
    software: "AutoCAD (MELAB 3, LSPU Siniloan)",
    summary: "Three-sheet piping drawing set for a modular pumping station designed to minimize head losses.",
    description: "Complete 3-sheet piping engineering drawing set with detailed component drawings, top and isometric views, and a full piping schematic diagram.",
    parameters: ["Pump: 2x2 centrifugal", "Fittings: 0.5\" x 2\" reducer, 0.5\" 90° standard elbow", "Valves: 0.5\" gate valve, 0.5\" check valve", "Tank diameter: 45.00 units", "Vertical rise: 122.00"],
    images: ["pumping-sheet-a1.png", "pumping-sheet-a2.png", "pumping-sheet-a3.png"]
  },
  {
    title: "ROV Hull with Voith Schneider Propeller (VSP) Thrusters",
    categories: ["AutoCAD 2D/3D"],
    software: "Autodesk AutoCAD",
    summary: "Conceptual faceted hull for a Remotely Operated Vehicle with VSP thrusters.",
    description: "Conceptual faceted hull design for a Remotely Operated Vehicle (ROV) integrating Voith Schneider Propeller thrusters, with cutaway views showing the internal thruster and electronics layout.",
    parameters: ["Hull form: faceted", "Propulsion: Voith Schneider Propellers", "Views: top, front, isometric cutaway"],
    images: ["rov-isometric.png", "rov-top.png", "rov-front.png"]
  },
  {
    title: "Multi-Stage Hydrocyclone Filtration System (CAD Design)",
    categories: ["AutoCAD 2D/3D"],
    software: "Autodesk AutoCAD",
    summary: "3D assembly of a series-connected hydrocyclone filtration manifold.",
    description: "3D mechanical assembly of a series-connected multi-stage hydrocyclone filtration manifold.",
    parameters: ["Conical separation chambers", "Tangential inlets", "Overflow and underflow piping", "Interconnecting bends"],
    images: ["hydrocyclone-cad.png", "hydrocyclone-cad-2.png", "hydrocyclone-cad-3.png"]
  },
  {
    title: "Multi-Stage Hydrocyclone Flow Simulation (CFD)",
    categories: ["Ansys Fluent"],
    software: "Ansys 2025 R2 Student Version",
    summary: "Velocity streamline analysis of water flowing through the hydrocyclone series.",
    description: "CFD analysis modeling water flow sequentially from the first hydrocyclone through the final stage, visualizing swirl patterns, velocity magnitude gradients and flow distribution across the series manifold.",
    parameters: ["Working fluid: water", "Velocity magnitude scales: up to 1.00 m/s and 0.40 m/s"],
    images: ["hydrocyclone-streamlines.png", "hydrocyclone-velocity-1.png", "hydrocyclone-velocity-2.png"]
  }
];

const FILTERS = ["All", "Autodesk CFD", "Ansys Fluent", "AutoCAD 2D/3D", "Piping & Lab"];
const $ = s => document.querySelector(s);

// Creates an element with an optional class and text
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

// Image slot: shows the expected filename until the file exists
function shot(file, alt, onClick) {
  const button = el("button", "shot");
  button.type = "button";
  const img = el("img");
  img.alt = alt;
  img.onerror = () => {
    button.classList.add("empty");
    button.textContent = "Add assets/" + file;
  };
  img.src = "assets/" + file;
  button.append(img);
  button.onclick = () => {
    if (!button.classList.contains("empty") || button.parentElement.classList.contains("card")) onClick(img);
  };
  return button;
}

function openImage(img) {
  $("#lb-img").src = img.src;
  $("#lb-img").alt = img.alt;
  $("#lightbox").showModal();
}

function openCase(p) {
  const title = el("h3", "", p.title);
  title.id = "m-title";
  const list = el("ul");
  list.append(...p.parameters.map(t => el("li", "", t)));
  const gallery = el("div", "gallery");
  gallery.append(...p.images.map((f, i) => shot(f, `${p.title}, image ${i + 1}`, openImage)));
  $("#m-body").replaceChildren(title, el("p", "meta", "Software: " + p.software),
    el("p", "", p.description), el("h3", "", "Key parameters"), list,
    el("h3", "", "Images (click to enlarge)"), gallery);
  $("#modal").showModal();
}

// Build cards
const cards = projects.map(p => {
  const card = el("article", "card");
  const body = el("div");
  const view = el("button", "btn", "View Case Study");
  view.onclick = () => openCase(p);
  body.append(el("h3", "", p.title), el("p", "meta", p.categories.join(", ")), el("p", "", p.summary), view);
  card.append(shot(p.images[0], p.title, () => openCase(p)), body);
  $("#grid").append(card);
  return { card, p };
});

// Category filters with a short fade
let timer;
FILTERS.forEach((name, i) => {
  const b = el("button", "btn alt", name);
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    clearTimeout(timer);
    cards.forEach(c => c.card.classList.add("fade"));
    timer = setTimeout(() => {
      cards.forEach(({ card, p }) => card.classList.toggle("hide", name !== "All" && !p.categories.includes(name)));
      requestAnimationFrame(() => cards.forEach(c => c.card.classList.remove("fade")));
    }, 250);
  };
  $("#filters").append(b);
});

// Close dialogs with the button or a backdrop click (Esc works natively)
document.querySelectorAll("dialog").forEach(d =>
  d.addEventListener("click", e => {
    if (e.target === d || e.target.hasAttribute("data-close")) d.close();
  }));

// Copy to clipboard with toast
let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2200);
}
document.querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    toast(b.dataset.label + " copied");
  } catch {
    toast("Couldn't copy. Please copy it manually: " + b.dataset.copy);
  }
});

// Mobile menu
const setMenu = open => {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
};
$("#menu").onclick = () => setMenu(!$("#links").classList.contains("open"));
$("#links").onclick = e => { if (e.target.closest("a")) setMenu(false); };

// Scroll animation: each section eases in the first time it appears
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.animate(
      [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }],
      { duration: 500, easing: "ease-out" });
    seen.unobserve(entry.target);
  }));
  document.querySelectorAll("section:not(.hero)").forEach(s => seen.observe(s));
}
