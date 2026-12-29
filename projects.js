const PROJECTS = {
  verde: {
    title: "Verde House",
    category: "Private Residence",
    image: "images/project-verde.jpg",
    typology: "Single-Level Courtyard Pavilion",
    palette: "Lime plaster, smoked timber, stone",
    year: "2026",
    scope: "Architecture & Custom Objects",
    lead: "A glass-and-stone residence designed to float quietly above water and hold dusk light inside.",
    copy: "Verde House blurs the boundary between garden and shelter. Steel-framed corner glazing opens the main living room directly onto a shallow reflecting pool, while deep timber eaves protect the interior from harsh afternoon glare. Every piece of seating and stone joinery was proportioned low so the surrounding trees remain the visual anchor."
  },
  amber: {
    title: "Amber Pavilion",
    category: "Evening Lounge",
    image: "images/project-amber.jpg",
    typology: "Double-Height Living Salon",
    palette: "Fluted walnut, travertine, ivory bouclé",
    year: "2026",
    scope: "Interior Architecture & Furniture",
    lead: "Arched walnut panelling and soft hidden cove light turn a tall room into an intimate evening retreat.",
    copy: "Conceived for slow conversation after sunset, Amber Pavilion balances monumental vertical arches with low, grounded upholstery. Hand-rubbed walnut cabinetry absorbs echo, warm indirect light traces the ceiling beams, and a solid honed travertine table anchors the center of the lounge."
  },
  stillwater: {
    title: "Stillwater Villa",
    category: "Coastal Retreat",
    image: "images/project-stillwater.jpg",
    typology: "Open-Air Horizon Residence",
    palette: "Coral stone, oiled teak, raw linen",
    year: "2025",
    scope: "Full Architectural Commission",
    lead: "Built to open completely to the breeze, framing the horizon between rough stone piers.",
    copy: "Stillwater Villa replaces closed corridors with a long shaded veranda stretching beside a dark-tiled infinity pool. Retractable glass doors disappear into stone pockets, allowing the bedroom and living pavilion to act as one continuous room from dawn until late night."
  },
  dusk: {
    title: "Dusk Suites",
    category: "Hospitality Suite",
    image: "images/project-dusk.jpg",
    typology: "Hillside Sanctuary Suites",
    palette: "Warm limewash, aged oak, brushed brass",
    year: "2026",
    scope: "Suite Architecture & Bespoke Lighting",
    lead: "A quiet sleeping chamber angled straight toward twilight hills with zero visual clutter.",
    copy: "Dusk Suites strips the hotel room back to essential textures: a grounded walnut platform bed, soft linen drapery, travertine flooring, and a curved reading nook beside the picture window. Warm cove lighting behind the headboard gently balances the cool blue evening outside."
  }
};

// Read ?id=... from the URL (defaults to "verde")
const params = new URLSearchParams(window.location.search);
const currentId = params.get("id") && PROJECTS[params.get("id")] ? params.get("id") : "verde";
const project = PROJECTS[currentId];

// Populate the page
document.title = `${project.title} — Studio Vana`;
document.getElementById("projHeroImg").src = project.image;
document.getElementById("projHeroImg").alt = project.title;
document.getElementById("projCategory").textContent = project.category;
document.getElementById("projTitle").textContent = project.title;
document.getElementById("projTypology").textContent = project.typology;
document.getElementById("projPalette").textContent = project.palette;
document.getElementById("projYear").textContent = project.year;
document.getElementById("projScope").textContent = project.scope;
document.getElementById("projLead").textContent = project.lead;
document.getElementById("projCopy").textContent = project.copy;

// Build the 3 "More Projects" cards (excludes whichever project you are viewing)
const similarGrid = document.getElementById("similarGrid");
Object.entries(PROJECTS)
  .filter(([id]) => id !== currentId)
  .forEach(([id, item]) => {
    const link = document.createElement("a");
    link.href = `project.html?id=${id}`;
    link.className = "similar-card";
    link.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <span>${item.category}</span>
      <h3>${item.title}</h3>
    `;
    similarGrid.appendChild(link);
  });