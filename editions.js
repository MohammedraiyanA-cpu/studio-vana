const EDITIONS = {
  kavi: {
    title: "Kavi",
    category: "Signature Edition · Coffee Table",
    price: "Starting from ₹68,000",
    description:
      "Carved from honed Roman travertine, Kavi balances monolithic stone weight with a recessed shadow gap that makes the top slab feel quietly suspended.",
    quote:
      "“Cut from solid blocks of natural stone, finished by hand so every open pore catches the shift from morning light to evening glow.”",
    dayImage: "images/kavi-day.jpg",
    nightImage: "images/kavi-night.jpg",
    gallery: [
      { src: "images/kavi-ed-detail.jpg", alt: "Kavi close-up corner joinery and travertine grain" },
      { src: "images/kavi-ed-styled.jpg", alt: "Kavi styled in a dusk living room with bouclé seating" }
    ],
    finishes: ["Honed Ivory Travertine", "Filled Warm Sand Travertine", "Brushed Silver Travertine"],
    sizes: ["120 × 70 × 30 cm", "140 × 80 × 32 cm", "Custom Dimensions"],
    specs: [
      ["Dimensions", "140 L × 80 W × 32 H cm"],
      ["Weight", "118 kg (two-piece base & slab)"],
      ["Material", "Solid Roman travertine, hand-honed"],
      ["Joinery", "Recessed shadow-gap plinth with steel pins"],
      ["Finish", "Matte breathable stone sealer"],
      ["Lead Time", "6 – 8 weeks, made to order"]
    ],
    anatomyImage: "images/kavi-night.jpg",
    hotspots: [
      {
        x: "58%",
        y: "62%",
        title: "Honed Travertine Slab",
        text: "45 mm thick top with softened architectural edges that stay cool to the touch and resist harsh glare."
      },
      {
        x: "46%",
        y: "70%",
        title: "Recessed Shadow Gap",
        text: "A 22 mm horizontal reveal separates the upper slab from the base blocks, creating a crisp floating line at dusk."
      },
      {
        x: "66%",
        y: "83%",
        title: "Monolithic Plinth Legs",
        text: "Weighted solid stone pedestals keep the table anchored with concealed felt pads underneath."
      }
    ]
  },

  sora: {
    title: "Sora",
    category: "Signature Edition · Lounge Chair",
    price: "Starting from ₹84,000",
    description:
      "A low-slung lounge chair pairing a solid kiln-dried ash frame with deep, hand-upholstered bouclé cushions built for quiet evening reading.",
    quote:
      "“Gentle proportions and sculpted armrests invite you to settle in, while the open timber frame keeps the room feeling light.”",
    dayImage: "images/sora-day.jpg",
    nightImage: "images/sora-night.jpg",
    gallery: [
      { src: "images/sora-ed-detail.jpg", alt: "Sora close-up timber joinery and bouclé weave" },
      { src: "images/sora-ed-styled.jpg", alt: "Sora styled in a warm minimalist reading corner" }
    ],
    finishes: ["Smoked Ash / Oatmeal Bouclé", "Natural Oak / Raw Linen", "Walnut Stain / Warm Taupe Wool"],
    sizes: ["Standard (78 × 82 × 72 cm)", "Wide Lounge (86 × 86 × 72 cm)", "Custom Dimensions"],
    specs: [
      ["Dimensions", "78 W × 82 D × 72 H cm (Seat H: 39 cm)"],
      ["Frame", "Kiln-dried solid ash, mortise-and-tenon"],
      ["Upholstery", "Heavyweight Belgian bouclé, removable covers"],
      ["Cushion Core", "High-resilience foam wrapped in feather-down"],
      ["Finish", "Hand-rubbed matte hardwax oil"],
      ["Lead Time", "5 – 7 weeks, made to order"]
    ],
    anatomyImage: "images/sora-night.jpg",
    hotspots: [
      {
        x: "45%",
        y: "42%",
        title: "Textured Bouclé Back",
        text: "Looped yarn upholstery adds tactile warmth and softens the room's acoustics under low ambient light."
      },
      {
        x: "34%",
        y: "58%",
        title: "Sculpted Timber Armrest",
        text: "Chamfered solid wood edges are sanded smooth by hand for a natural resting curve."
      },
      {
        x: "60%",
        y: "76%",
        title: "Tapered Joinery Frame",
        text: "Angled rear legs give the silhouette a grounded stance without visible metal brackets."
      }
    ]
  },

  nura: {
    title: "Nura",
    category: "Signature Edition · Table Lamp",
    price: "Starting from ₹26,500",
    description:
      "A sculptural carved-walnut table lamp with an open architectural void and a raw linen drum shade that casts a soft, glare-free pool of warm light.",
    quote:
      "“Carved from solid timber to read like a quiet sculpture by day, and effortlessly atmospheric once the sun drops.”",
    dayImage: "images/nura-day.jpg",
    nightImage: "images/nura-night.jpg",
    gallery: [
      { src: "images/nura-ed-detail.jpg", alt: "Nura close-up carved walnut arch and linen shade" },
      { src: "images/nura-ed-styled.jpg", alt: "Nura styled on a timber console table at dusk" }
    ],
    finishes: ["Oiled American Walnut / Natural Linen", "Smoked Teak / Warm Cream Linen", "Natural White Oak / Unbleached Cotton"],
    sizes: ["Table (Ø 28 × 48 cm)", "Tall Console (Ø 34 × 60 cm)"],
    specs: [
      ["Dimensions", "Ø 28 × 48 H cm"],
      ["Base", "Hand-carved solid walnut with open arch"],
      ["Shade", "Hand-laminated raw Belgian linen drum"],
      ["Lighting", "E27 warm dimmable LED (2700K included)"],
      ["Cord", "2.2 m braided fabric cord with brass dimmer"],
      ["Lead Time", "3 – 4 weeks, made to order"]
    ],
    anatomyImage: "images/nura-night.jpg",
    hotspots: [
      {
        x: "50%",
        y: "28%",
        title: "Raw Linen Diffuser",
        text: "Tightly woven natural linen softens the 2700K bulb into an even, candle-like glow."
      },
      {
        x: "50%",
        y: "55%",
        title: "Carved Arch Void",
        text: "Hollowed by hand from a solid timber block so ambient light passes through the silhouette."
      },
      {
        x: "50%",
        y: "80%",
        title: "Weighted Walnut Base",
        text: "Finished in matte plant oil with a cork-lined underside to protect stone and wood consoles."
      }
    ]
  },

  milo: {
    title: "Milo",
    category: "Signature Edition · Fluted Sideboard",
    price: "Starting from ₹1,18,000",
    description:
      "A curved-corner walnut sideboard wrapped in continuous vertical tambour slats, concealing generous shelving behind effortless sliding doors.",
    quote:
      "“Softly rounded ends and rhythmic vertical fluting turn everyday storage into an architectural centerpiece.”",
    dayImage: "images/milo-day.jpg",
    nightImage: "images/milo-night.jpg",
    gallery: [
      { src: "images/milo-ed-detail.jpg", alt: "Milo close-up fluted walnut tambour slats and curved corner" },
      { src: "images/milo-ed-styled.jpg", alt: "Milo styled against a limewash wall in a minimalist living room" }
    ],
    finishes: ["Oiled Dark Walnut", "Natural White Oak", "Smoked Burma Teak"],
    sizes: ["Compact (160 × 45 × 76 cm)", "Standard (190 × 45 × 76 cm)", "Long Console (220 × 48 × 76 cm)"],
    specs: [
      ["Dimensions", "190 L × 45 D × 76 H cm"],
      ["Body", "Solid walnut frame with fluted tambour doors"],
      ["Interior", "4 adjustable solid wood shelves + cable cutouts"],
      ["Hardware", "Concealed soft-glide track mechanism"],
      ["Finish", "Hand-rubbed matte hardwax oil"],
      ["Lead Time", "6 – 8 weeks, made to order"]
    ],
    anatomyImage: "images/milo-night.jpg",
    hotspots: [
      {
        x: "35%",
        y: "42%",
        title: "Radiused Timber Top",
        text: "Softly curved corners eliminate sharp edges and flow seamlessly into the fluted front."
      },
      {
        x: "55%",
        y: "58%",
        title: "Sliding Tambour Slats",
        text: "Individually milled vertical staves glide smoothly around the curves without swinging into the room."
      },
      {
        x: "26%",
        y: "80%",
        title: "Turned Dowel Legs",
        text: "Inset solid timber legs lift the cabinet cleanly off the floor for an airy visual profile."
      }
    ]
  },

  tera: {
    title: "Tera",
    category: "Signature Edition · Platform Bed",
    price: "Starting from ₹96,000",
    description:
      "A low architectural platform bed pairing a wide, cantilevered solid-timber deck with a softly padded natural linen headboard.",
    quote:
      "“Grounded proportions and a recessed plinth base give the bedroom a calm, restorative horizon.”",
    dayImage: "images/tera-day.jpg",
    nightImage: "images/tera-night.jpg",
    gallery: [
      { src: "images/tera-ed-detail.jpg", alt: "Tera close-up cantilevered oak platform corner and linen headboard" },
      { src: "images/tera-ed-styled.jpg", alt: "Tera styled in a sunlit minimalist bedroom" }
    ],
    finishes: ["Natural White Oak / Raw Linen", "Oiled Walnut / Oatmeal Bouclé", "Warm Teak / Unbleached Cotton"],
    sizes: ["Queen (160 × 200 cm mattress)", "King (180 × 200 cm mattress)", "Super King (200 × 200 cm mattress)"],
    specs: [
      ["Dimensions", "210 W × 226 L × 96 H cm (King)"],
      ["Frame", "Solid kiln-dried oak or walnut cantilevered deck"],
      ["Headboard", "High-density foam upholstered in Belgian linen"],
      ["Support", "Breathable solid hardwood slatted base"],
      ["Finish", "Zero-VOC matte natural oil"],
      ["Lead Time", "6 – 8 weeks, made to order"]
    ],
    anatomyImage: "images/tera-night.jpg",
    hotspots: [
      {
        x: "32%",
        y: "42%",
        title: "Upholstered Linen Headboard",
        text: "Framed cleanly in solid timber, padded for comfortable evening reading."
      },
      {
        x: "48%",
        y: "66%",
        title: "Cantilevered Timber Deck",
        text: "A wide mitered wood ledge frames the mattress and doubles as a low perimeter shelf."
      },
      {
        x: "38%",
        y: "78%",
        title: "Recessed Shadow Plinth",
        text: "Set inward beneath the deck to create a floating silhouette while keeping toe-kick space clear."
      }
    ]
  },

  vela: {
    title: "Vela",
    category: "Signature Edition · Curved Sofa",
    price: "Starting from ₹1,45,000",
    description:
      "A sweeping, channel-tufted curved sofa wrapped in heavyweight ivory bouclé, designed to anchor open-plan living rooms with sculptural softness.",
    quote:
      "“No hard corners, no exposed legs—just a continuous, enveloping curve built for unhurried conversation.”",
    dayImage: "images/vela-day.jpg",
    nightImage: "images/vela-night.jpg",
    gallery: [
      { src: "images/vela-ed-detail.jpg", alt: "Vela close-up channeled ivory bouclé texture and curves" },
      { src: "images/vela-ed-styled.jpg", alt: "Vela styled in a sunlit living room with a travertine coffee table" }
    ],
    finishes: ["Ivory Heavyweight Bouclé", "Warm Sand Linen-Blend", "Oatmeal Performance Weave"],
    sizes: ["3-Seater Curve (240 cm)", "4-Seater Grand Curve (300 cm)", "Custom Modular Arc"],
    specs: [
      ["Dimensions", "300 W × 112 D × 74 H cm (Seat H: 41 cm)"],
      ["Structure", "FSC-certified solid hardwood & bent-ply frame"],
      ["Upholstery", "Heavyweight looped Belgian bouclé"],
      ["Cushioning", "Multi-density sculpted foam with dacron wrap"],
      ["Base", "Concealed recessed glides for a floor-hugging look"],
      ["Lead Time", "7 – 9 weeks, made to order"]
    ],
    anatomyImage: "images/vela-night.jpg",
    hotspots: [
      {
        x: "45%",
        y: "45%",
        title: "Channel-Tufted Back",
        text: "Deep vertical channels hug the curved frame and hold their sculptural volume over years of use."
      },
      {
        x: "60%",
        y: "58%",
        title: "Heavyweight Ivory Bouclé",
        text: "Richly textured looped yarn resists everyday wear while catching natural daylight softly."
      },
      {
        x: "35%",
        y: "72%",
        title: "Floor-Hugging Silhouette",
        text: "Concealed low-profile glides keep the sofa visually grounded without exposed legs."
      }
    ]
  }
};

// Load requested edition from ?id=... (defaults to "kavi")
const params = new URLSearchParams(window.location.search);
const key = params.get("id") && EDITIONS[params.get("id")] ? params.get("id") : "kavi";
const item = EDITIONS[key];

// Populate text & hero image
document.title = `${item.title} — Studio Vana`;
document.getElementById("edTitle").textContent = item.title;
document.getElementById("edCategory").textContent = item.category;
document.getElementById("edPrice").textContent = item.price;
document.getElementById("edDesc").textContent = item.description;
document.getElementById("edQuote").textContent = item.quote;

const heroImg = document.getElementById("edHeroImg");
heroImg.src = item.dayImage;
heroImg.alt = `${item.title} in daylight`;

// Day / Night toggle
const btnDay = document.getElementById("btnDay");
const btnNight = document.getElementById("btnNight");

btnDay.addEventListener("click", () => {
  heroImg.src = item.dayImage;
  btnDay.classList.add("is-active");
  btnNight.classList.remove("is-active");
});

btnNight.addEventListener("click", () => {
  heroImg.src = item.nightImage;
  btnNight.classList.add("is-active");
  btnDay.classList.remove("is-active");
});

// Append alternate angle gallery images
const gallery = document.getElementById("edGallery");
item.gallery.forEach((photo) => {
  const wrap = document.createElement("div");
  wrap.className = "ed-photo-wrap";
  wrap.innerHTML = `<img src="${photo.src}" alt="${photo.alt}">`;
  gallery.appendChild(wrap);
});

// Populate dropdowns
const finishSelect = document.getElementById("edFinish");
item.finishes.forEach((f) => {
  const opt = document.createElement("option");
  opt.textContent = f;
  finishSelect.appendChild(opt);
});

const sizeSelect = document.getElementById("edSize");
item.sizes.forEach((s) => {
  const opt = document.createElement("option");
  opt.textContent = s;
  sizeSelect.appendChild(opt);
});

// Populate hairline-ruled specs
const specList = document.getElementById("edSpecList");
item.specs.forEach(([label, value]) => {
  const row = document.createElement("div");
  row.className = "ed-spec-row";
  row.innerHTML = `<span>${label}</span><span>${value}</span>`;
  specList.appendChild(row);
});

// Populate Hotspot Anatomy image & pins
const anatomyImg = document.getElementById("edAnatomyImg");
anatomyImg.src = item.anatomyImage;
anatomyImg.alt = `${item.title} material anatomy`;

const stage = document.getElementById("hotspotStage");
item.hotspots.forEach((spot) => {
  const el = document.createElement("div");
  el.className = "hotspot";
  el.style.left = spot.x;
  el.style.top = spot.y;
  el.innerHTML = `
    <button type="button" class="hotspot-dot" aria-label="${spot.title}"></button>
    <div class="hotspot-card">
      <h4>${spot.title}</h4>
      <p>${spot.text}</p>
    </div>
  `;
  stage.appendChild(el);
});

// Pass selected edition, finish, and size to the Inquiry form
const ctaBtn = document.querySelector(".ed-cta");
if (ctaBtn) {
  ctaBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const finish = finishSelect.value;
    const size = sizeSelect.value;
    const url = `index.html?piece=${encodeURIComponent(item.title)}&finish=${encodeURIComponent(finish)}&size=${encodeURIComponent(size)}#inquire`;
    window.location.href = url;
  });
}