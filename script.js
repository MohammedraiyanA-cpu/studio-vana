/* ======================================================
   1. SETTINGS - real Ezgif timelapse frames in /frames
   ====================================================== */
const USE_REAL_FRAMES = true;
const FRAME_COUNT = 72;              // was 144
const FRAME_FOLDER = "frames-lite";  // was "frames"
const FRAME_PREFIX = "ezgif-frame-";// e.g. ezgif-frame-001.jpg
const FRAME_EXT = ".jpg";           // Lowercase .jpg
const PAD_DIGITS = 3;               // 3 digits = 001, 002 ... 144

const heroTrack = document.getElementById("heroTrack");
const canvas = document.getElementById("heroCanvas");
const ctx = canvas.getContext("2d");
const timeLabel = document.getElementById("timeLabel");
const phaseLabel = document.getElementById("phaseLabel");
const scrollFill = document.getElementById("scrollFill");
const heroScrim = document.querySelector(".hero-scrim");

// Helper: keep a number between min and max
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// Helper: smooth blend between two numbers (a -> b by factor t)
function lerp(a, b, t) {
  return a + (b - a) * t;
}

/* ======================================================
   2. REAL FRAME LOADER
   ====================================================== */
let needsRedraw = true;
const frames = [];
if (USE_REAL_FRAMES) {
  for (let i = 1; i <= FRAME_COUNT; i++) {
    const num = String(i).padStart(PAD_DIGITS, "0");
    const img = new Image();
    img.onload = () => {
      needsRedraw = true;
    };
    img.src = `${FRAME_FOLDER}/${FRAME_PREFIX}${num}${FRAME_EXT}`;
    frames.push(img);
  }
}

// Draws an image to fill the canvas like CSS object-fit: cover
function drawCoverImage(img, viewW, viewH) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const viewRatio = viewW / viewH;
  let drawW, drawH, offsetX, offsetY;

  if (viewRatio > imgRatio) {
    drawW = viewW;
    drawH = viewW / imgRatio;
    offsetX = 0;
    offsetY = (viewH - drawH) / 2;
  } else {
    drawH = viewH;
    drawW = viewH * imgRatio;
    offsetX = (viewW - drawW) / 2;
    offsetY = 0;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/* =========================================================
   3. BUILT-IN PLACEHOLDER SCENE (lets you test scrolling now)
   ========================================================= */
const SKY_STOPS = [
  { p: 0.00, top: "#3d7fb8", mid: "#7fb8e0", horizon: "#d8ecf7" }, // Midday
  { p: 0.35, top: "#3c72a8", mid: "#8ab3d6", horizon: "#e8e4d8" }, // Afternoon
  { p: 0.56, top: "#485985", mid: "#d48d68", horizon: "#f5cd96" }, // Golden hour
  { p: 0.72, top: "#2e315c", mid: "#b9576a", horizon: "#ed9766" }, // Sunset
  { p: 0.85, top: "#131e3b", mid: "#283f69", horizon: "#61628a" }, // Blue hour
  { p: 1.00, top: "#080d18", mid: "#11192e", horizon: "#1d2942" }  // Night
];

// Fixed star positions generated once so they never flicker
const STARS = Array.from({ length: 70 }, () => ({
  x: Math.random(),
  y: Math.random() * 0.58,
  r: 0.7 + Math.random() * 1.4
}));

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(a, b, t) {
  const c1 = hexToRgb(a);
  const c2 = hexToRgb(b);
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const bl = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${bl})`;
}

function getSky(p) {
  for (let i = 0; i < SKY_STOPS.length - 1; i++) {
    const a = SKY_STOPS[i];
    const b = SKY_STOPS[i + 1];
    if (p >= a.p && p <= b.p) {
      const localT = (p - a.p) / (b.p - a.p);
      return {
        top: mixHex(a.top, b.top, localT),
        mid: mixHex(a.mid, b.mid, localT),
        horizon: mixHex(a.horizon, b.horizon, localT)
      };
    }
  }
  return SKY_STOPS[SKY_STOPS.length - 1];
}

function drawPlaceholderScene(w, h, p) {
  const sky = getSky(p);

  // Sky gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, sky.top);
  grad.addColorStop(0.55, sky.mid);
  grad.addColorStop(1, sky.horizon);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Stars appear softly after sunset
  const starAlpha = clamp((p - 0.72) / 0.25, 0, 0.9);
  if (starAlpha > 0) {
    ctx.fillStyle = `rgba(255, 250, 240, ${starAlpha})`;
    STARS.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Sun drops down toward the horizon as you scroll
  const sunX = lerp(w * 0.68, w * 0.78, p);
  const sunY = lerp(h * 0.18, h * 0.88, clamp(p / 0.78, 0, 1));
  const sunFade = 1 - clamp((p - 0.65) / 0.16, 0, 1);
  if (sunFade > 0) {
    const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, Math.min(w, h) * 0.3);
    glow.addColorStop(0, `rgba(255, 244, 204, ${0.95 * sunFade})`);
    glow.addColorStop(0.3, `rgba(255, 198, 130, ${0.42 * sunFade})`);
    glow.addColorStop(1, "rgba(255, 180, 110, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  }

  // Horizon hill silhouette
  const groundY = h * 0.74;
  ctx.fillStyle = mixHex("#4f6159", "#0b111b", clamp(p * 1.15, 0, 1));
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.quadraticCurveTo(w * 0.32, groundY - h * 0.11, w * 0.65, groundY - h * 0.02);
  ctx.quadraticCurveTo(w * 0.85, groundY + h * 0.03, w, groundY - h * 0.07);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Foreground terrace ground
  ctx.fillStyle = mixHex("#2f3834", "#06080d", clamp(p * 1.1, 0, 1));
  ctx.fillRect(0, groundY + h * 0.02, w, h);

  // Minimalist architectural villa centered slightly right
  const vW = Math.min(w * 0.66, 620);
  const vH = vW * 0.36;
  const vX = (w - vW) * 0.56;
  const vY = groundY + h * 0.02 - vH;

  // Interior glass warmth turns on from dusk into night
  const lampOn = clamp((p - 0.42) / 0.42, 0, 1);
  const glassColor = mixHex("#243947", "#ffcf86", lampOn);
  const wallColor = mixHex("#d6d0c4", "#1b2029", clamp(p * 1.05, 0, 1));
  const roofColor = mixHex("#26282a", "#0c0f14", p);

  // Soft amber spill on the terrace at night
  if (lampOn > 0.05) {
    const spill = ctx.createRadialGradient(
      vX + vW * 0.5, vY + vH, 10,
      vX + vW * 0.5, vY + vH + 20, vW * 0.55
    );
    spill.addColorStop(0, `rgba(255, 196, 110, ${0.42 * lampOn})`);
    spill.addColorStop(1, "rgba(255, 180, 90, 0)");
    ctx.fillStyle = spill;
    ctx.fillRect(vX - vW * 0.4, vY + vH - 30, vW * 1.8, vW * 0.5);
  }

  // Main concrete box + overhanging cantilevered roof
  ctx.fillStyle = wallColor;
  ctx.fillRect(vX, vY + vH * 0.12, vW, vH * 0.88);
  ctx.fillStyle = roofColor;
  ctx.fillRect(vX - vW * 0.08, vY, vW * 1.16, vH * 0.14);

  // Wide glass opening (lower living room)
  ctx.fillStyle = glassColor;
  ctx.fillRect(vX + vW * 0.08, vY + vH * 0.28, vW * 0.56, vH * 0.62);

  // Thin window mullions (architectural frame lines)
  ctx.strokeStyle = roofColor;
  ctx.lineWidth = Math.max(2, vW * 0.005);
  ctx.beginPath();
  ctx.moveTo(vX + vW * 0.27, vY + vH * 0.28);
  ctx.lineTo(vX + vW * 0.27, vY + vH * 0.9);
  ctx.moveTo(vX + vW * 0.45, vY + vH * 0.28);
  ctx.lineTo(vX + vW * 0.45, vY + vH * 0.9);
  ctx.stroke();

  // Warm upper side window
  ctx.fillStyle = glassColor;
  ctx.fillRect(vX + vW * 0.72, vY + vH * 0.34, vW * 0.18, vH * 0.32);
}

/* ======================================================
   4. SCROLL ENGINE (Links scroll position -> exact frame)
   ====================================================== */
let targetProgress = 0;
let currentProgress = 0;
let lastRendered = -1;
let viewW = 0;
let viewH = 0;

// Matches the real clip's lighting shifts (0 -> midday, 1 -> midnight)
const TIME_STOPS = [
  { p: 0.00, mins: 720 },  // 12:00 Midday
  { p: 0.17, mins: 1020 }, // 17:00 Golden Hour
  { p: 0.34, mins: 1110 }, // 18:30 Sunset
  { p: 0.50, mins: 1170 }, // 19:30 Blue Hour
  { p: 0.72, mins: 1290 }, // 21:30 Night
  { p: 1.00, mins: 1440 }  // 00:00 Midnight
];

function getTimeMinutes(p) {
  for (let i = 0; i < TIME_STOPS.length - 1; i++) {
    const a = TIME_STOPS[i];
    const b = TIME_STOPS[i + 1];
    if (p >= a.p && p <= b.p) {
      const localT = (p - a.p) / (b.p - a.p);
      return Math.round(lerp(a.mins, b.mins, localT));
    }
  }
  return TIME_STOPS[TIME_STOPS.length - 1].mins;
}

function findNearestLoadedFrame(idx) {
  const exact = frames[idx];
  if (exact && exact.complete && exact.naturalWidth > 0) return exact;

  // Search outward from idx so fast scrolling never flashes back to frame 001
  for (let offset = 1; offset < frames.length; offset++) {
    const prev = frames[idx - offset];
    if (prev && prev.complete && prev.naturalWidth > 0) return prev;
    const next = frames[idx + offset];
    if (next && next.complete && next.naturalWidth > 0) return next;
  }
  return null;
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  viewW = Math.max(1, Math.round(rect.width));
  viewH = Math.max(1, Math.round(rect.height));
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  needsRedraw = true;
  renderFrame(currentProgress);
  lastRendered = currentProgress;
  needsRedraw = false;
}
function getScrollProgress() {
  const rect = heroTrack.getBoundingClientRect();
  const scrollable = heroTrack.offsetHeight - window.innerHeight;
  if (scrollable <= 0) {
    // Compact mobile hero: scrub midday -> night as you scroll past it
    const distance = Math.max(1, heroTrack.offsetHeight - 56);
    return clamp(-rect.top / distance, 0, 1);
  }
  return clamp(-rect.top / scrollable, 0, 1);
}
// Matches the compact mobile layout in style.css
const mobileHeroMQ = window.matchMedia("(max-width: 600px)");
const AUTOPLAY_DURATION = 7500;     // 7.5s for midday -> midnight (each way)
const AUTOPLAY_PAUSE_NIGHT = 2000;  // 2s hold on starry night
const AUTOPLAY_PAUSE_DAY = 1200;    // 1.2s hold on midday
let autoPlayProgress = 0;
let autoPlayDir = 1;                // 1 = forward, -1 = back
let pauseRemaining = 900;           // brief pause on load
let lastTickTime = performance.now();

function getScrollProgress() {
  const rect = heroTrack.getBoundingClientRect();
  const scrollable = heroTrack.offsetHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return clamp(-rect.top / scrollable, 0, 1);
}

function updateLabels(p) {
  const totalMinutes = getTimeMinutes(p);
  const hh = String(Math.floor(totalMinutes / 60) % 24).padStart(2, "0");
  const mm = String(totalMinutes % 60).padStart(2, "0");
  timeLabel.textContent = `${hh}:${mm}`;

  let phase = "Midday";
  if (p >= 0.95) phase = "Midnight";
  else if (p >= 0.62) phase = "Night";
  else if (p >= 0.46) phase = "Blue Hour";
  else if (p >= 0.28) phase = "Sunset";
  else if (p >= 0.14) phase = "Golden Hour";
  phaseLabel.textContent = phase;

  scrollFill.style.width = `${p * 100}%`;

  // Fade the midnight radial vignette in from sunset to peak night
  if (heroScrim) {
    const nightAmount = clamp((p - 0.42) / 0.42, 0, 1);
    heroScrim.style.setProperty("--night", nightAmount.toFixed(3));
  }
}

function renderFrame(p) {
  updateLabels(p);

  if (USE_REAL_FRAMES && frames.length > 0) {
    const idx = clamp(Math.round(p * (FRAME_COUNT - 1)), 0, FRAME_COUNT - 1);
    const chosen = findNearestLoadedFrame(idx);
    if (chosen) {
      drawCoverImage(chosen, viewW, viewH);
      return;
    }
  }

  drawPlaceholderScene(viewW, viewH, p);
}

// Smooth loop: auto-cycles on compact mobile, scroll-scrubs on desktop
function tick(now) {
  const dt = Math.min(Math.max((now - lastTickTime) / 1000, 0), 0.1);
  lastTickTime = now;

  if (mobileHeroMQ.matches) {
    if (pauseRemaining > 0) {
      pauseRemaining -= dt * 1000;
    } else {
      autoPlayProgress += (dt * 1000 / AUTOPLAY_DURATION) * autoPlayDir;
      if (autoPlayProgress >= 1) {
        autoPlayProgress = 1;
        autoPlayDir = -1;
        pauseRemaining = AUTOPLAY_PAUSE_NIGHT;
      } else if (autoPlayProgress <= 0) {
        autoPlayProgress = 0;
        autoPlayDir = 1;
        pauseRemaining = AUTOPLAY_PAUSE_DAY;
      }
    }
    currentProgress = autoPlayProgress;
  } else {
    targetProgress = getScrollProgress();
    currentProgress = lerp(currentProgress, targetProgress, 0.14);
    if (Math.abs(targetProgress - currentProgress) < 0.0005) {
      currentProgress = targetProgress;
    }
  }

  if (needsRedraw || currentProgress !== lastRendered) {
    renderFrame(currentProgress);
    lastRendered = currentProgress;
    needsRedraw = false;
  }

  requestAnimationFrame(tick);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(tick);

/* =========================================================
   5. ADAPTIVE HEADER — flips dark once past the hero
   ========================================================= */
const siteHeader = document.querySelector(".site-header");
function updateHeaderTheme() {
  if (!siteHeader || !heroTrack) return;
  const about = document.getElementById("about");
  const overAbout =
    about &&
    about.getBoundingClientRect().top <= 64 &&
    about.getBoundingClientRect().bottom > 64;
  siteHeader.classList.toggle("is-light", Boolean(overAbout));
}

window.addEventListener("scroll", updateHeaderTheme, { passive: true });
updateHeaderTheme();

/* =========================================================
   6. SIGNATURE EDITIONS — central product list (drives rail)
   Swap filenames here if your images download as .jpg / .webp
   ========================================================= */
const EDITIONS = [
  {
    id: "kavi",
    name: "Kavi",
    subtitle: "Travertine Coffee Table",
    category: "Tables",
    price: "₹ 68,000",
    dimensions: "120 × 70 × 32 cm",
    dayImg: "images/kavi-day.jpg",
    nightImg: "images/kavi-night.jpg"
  },
  {
    id: "sora",
    name: "Sora",
    subtitle: "Bouclé & Walnut Lounge",
    category: "Seating",
    price: "₹ 84,000",
    dimensions: "78 × 82 × 74 cm",
    dayImg: "images/sora-day.jpg",
    nightImg: "images/sora-night.jpg"
  },
  {
    id: "nura",
    name: "Nura",
    subtitle: "Carved Walnut Table Lamp",
    category: "Lighting",
    price: "₹ 26,500",
    dimensions: "Ø 18 × 42 cm",
    dayImg: "images/nura-day.jpg",
    nightImg: "images/nura-night.jpg"
  },
  {
    id: "milo",
    name: "Milo",
    subtitle: "Fluted Walnut Sideboard",
    category: "Storage",
    price: "₹ 1,18,000",
    dimensions: "180 × 46 × 72 cm",
    dayImg: "images/milo-day.jpg",
    nightImg: "images/milo-night.jpg"
  },
  {
    id: "tera",
    name: "Tera",
    subtitle: "Low Smoked Oak Bed",
    category: "Bedroom",
    price: "₹ 1,45,000",
    dimensions: "212 × 228 × 94 cm",
    dayImg: "images/tera-day.jpg",
    nightImg: "images/tera-night.jpg"
  },
  {
    id: "vela",
    name: "Vela",
    subtitle: "Curved Bouclé Sofa",
    category: "Seating",
    price: "₹ 1,62,000",
    dimensions: "265 × 104 × 71 cm",
    dayImg: "images/vela-day.jpg",
    nightImg: "images/vela-night.jpg"
  }
];

/* =========================================================
   7. UNIFIED HORIZONTAL SCROLL REEL
      Vertical scroll drives: Editions -> Homes after dusk -> Spaces
   ========================================================= */
const hScrollTrack = document.getElementById("editions");
const hScrollReel = document.getElementById("hScrollReel");
let maxReelShift = 0;

function updateReelMetrics() {
  if (!hScrollTrack || !hScrollReel) return;








  maxReelShift = Math.max(0, hScrollReel.scrollWidth - window.innerWidth);
  // Give the track enough vertical scroll distance to glide all the way to the end
  hScrollTrack.style.height = `${window.innerHeight + maxReelShift}px`;
  syncHorizontalReel();
}
const hBridgePhrase = document.querySelector(".h-bridge-phrase");

function updateBridgeFocus() {
  if (!hBridgePhrase) return;

 





  const rect = hBridgePhrase.getBoundingClientRect();
  const viewCenter = window.innerWidth / 2;
  const phraseCenter = rect.left + rect.width / 2;

  // 0 when dead center, grows toward 1 as it moves off to either side
  const distance = Math.min(Math.abs(phraseCenter - viewCenter) / (window.innerWidth * 0.55), 1);

  const blurPx = distance * 14;          // 14px blurry -> 0px razor sharp
  const opacity = 1 - distance * 0.78;   // 0.22 faint -> 1.0 crisp ivory
  const scale = 1 - distance * 0.04;     // subtle zoom-in as it focuses

  hBridgePhrase.style.filter = `blur(${blurPx.toFixed(1)}px)`;
  hBridgePhrase.style.opacity = opacity.toFixed(2);
  hBridgePhrase.style.transform = `scale(${scale.toFixed(3)})`;
}

function syncHorizontalReel() {
  if (!hScrollTrack || !hScrollReel) return;
  const scrolled = clamp(-hScrollTrack.getBoundingClientRect().top, 0, maxReelShift);
  hScrollReel.style.transform = `translate3d(${-scrolled}px, 0, 0)`;
  updateBridgeFocus();
}

window.addEventListener("scroll", syncHorizontalReel, { passive: true });
window.addEventListener("resize", updateReelMetrics);
window.addEventListener("load", updateReelMetrics);
updateReelMetrics();

// Also recalculate reel width whenever a filter pill changes the number of visible cards
document.querySelectorAll(".edition-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    setTimeout(updateReelMetrics, 60);
  });
});

/* =========================================================
   8. SPACES IN CONTEXT — 3-thumbnail switcher + jagged wipe
   Swap these image paths for your real room photographs
   ========================================================= */
const SPACES = [
  {
    typology: "Residence",
    title: "A quiet lounge in Indiranagar",
    copy: "Paired lime-plaster walls with the Vela curved sofa and a single Nura walnut lamp beside the linen drapery. By day it reads like soft sculpture; after eight it holds the whole room in amber light.",
    quote: "“We kept the walls bare so the evening shadow could do the decorating.”",
    author: "Ananya Menon — Bengaluru",
    image: "images/space-living.jpg" // Swap with images/space-living.jpg once added
  },
  {
    typology: "Hospitality",
    title: "A warm foyer by Fort Kochi",
    copy: "Deep arched doorways framed in dark plaster, anchored by the Milo fluted sideboard and soft upward lighting that turns arrival into a calm pause away from the street.",
    quote: "“Guests stop talking for a second the moment they step past the arch.”",
    author: "Rohan Varghese — Kochi",
    image: "images/space-foyer.jpg" // Swap with images/space-foyer.jpg once added
  },
  {
    typology: "Bedroom Suite",
    title: "A low suite in the Coorg hills",
    copy: "Built around the Tera smoked-oak platform bed and unbleached linen bedding so morning fog and warm bedside lamps share the exact same quiet horizon line.",
    quote: "“Nothing competes for attention here — it simply lets the room breathe.”",
    author: "Meera Nair — Kodagu",
    image: "images/space-bedroom.jpg" // Swap with images/space-bedroom.jpg once added
  }
];

const spacesImgBase = document.getElementById("spacesImgBase");
const spacesWipeLayer = document.getElementById("spacesWipeLayer");
const spacesImgNext = document.getElementById("spacesImgNext");
const spacesThumbs = document.getElementById("spacesThumbs");
const spacesTypology = document.getElementById("spacesTypology");
const spacesTitle = document.getElementById("spacesTitle");
const spacesTextWrap = document.getElementById("spacesTextWrap");
const spacesCopy = document.getElementById("spacesCopy");
const spacesQuote = document.getElementById("spacesQuote");
const spacesAuthor = document.getElementById("spacesAuthor");
const spacesCurrent = document.getElementById("spacesCurrent");
const spacesTotal = document.getElementById("spacesTotal");
const spacesCounterFill = document.getElementById("spacesCounterFill");
const spacePrev = document.getElementById("spacePrev");
const spaceNext = document.getElementById("spaceNext");

let activeSpaceIdx = 0;
let isSpaceTransitioning = false;

function buildSpaceThumbs() {
  if (!spacesThumbs) return;
  spacesThumbs.innerHTML = "";
  spacesTotal.textContent = String(SPACES.length).padStart(2, "0");

  SPACES.forEach((space, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = idx === activeSpaceIdx ? "space-thumb is-active" : "space-thumb";
    btn.setAttribute("aria-label", space.title);

    const img = document.createElement("img");
    img.src = space.image;
    img.alt = "";
    btn.appendChild(img);

    btn.addEventListener("click", () => goToSpace(idx));
    spacesThumbs.appendChild(btn);
  });
}

function goToSpace(nextIdx) {
  if (isSpaceTransitioning || nextIdx === activeSpaceIdx) return;
  isSpaceTransitioning = true;

  const target = SPACES[nextIdx];
  activeSpaceIdx = nextIdx;

  // Update active thumbnail border
  spacesThumbs.querySelectorAll(".space-thumb").forEach((el, i) => {
    el.classList.toggle("is-active", i === nextIdx);
  });

  // Update counter & progress line
  spacesCurrent.textContent = String(nextIdx + 1).padStart(2, "0");
  spacesCounterFill.style.width = `${((nextIdx + 1) / SPACES.length) * 100}%`;

  // Slide out old words cleanly
  spacesTitle.classList.add("is-changing");
  spacesTextWrap.classList.add("is-changing");

  // Prepare jagged wipe layer with the incoming room image
  const maskUrl = createOrganicEdgeMask((nextIdx + 1) * 5.3 + 2.1);
  spacesWipeLayer.classList.remove("is-wiping");
  spacesWipeLayer.style.setProperty("--space-mask", `url("${maskUrl}")`);
  spacesImgNext.src = target.image;

  // Force reflow so mask restarts cleanly from the bottom every time
  void spacesWipeLayer.offsetWidth;
  spacesWipeLayer.classList.add("is-wiping");

  // Swap text midway while words are faded down
  setTimeout(() => {
    spacesTypology.textContent = target.typology;
    spacesTitle.textContent = target.title;
    spacesCopy.textContent = target.copy;
    spacesQuote.textContent = target.quote;
    spacesAuthor.textContent = target.author;
    spacesTitle.classList.remove("is-changing");
    spacesTextWrap.classList.remove("is-changing");
  }, 280);

  // Lock incoming image as the new base once the jagged wipe completes
  setTimeout(() => {
    spacesImgBase.src = target.image;
    spacesWipeLayer.classList.remove("is-wiping");
    isSpaceTransitioning = false;
  }, 800);
}

if (spacesThumbs && spacesImgBase) {
  buildSpaceThumbs();

  spacePrev.addEventListener("click", () => {
    const prev = (activeSpaceIdx - 1 + SPACES.length) % SPACES.length;
    goToSpace(prev);
  });

  spaceNext.addEventListener("click", () => {
    const next = (activeSpaceIdx + 1) % SPACES.length;
    goToSpace(next);
  });
}

const editionsRail = document.getElementById("editionsRail");
const editionFilterBtns = document.querySelectorAll(".edition-filter");

function updateEditionCounts() {
  document.querySelectorAll(".edition-count").forEach((el) => {
    const key = el.dataset.count;
    const total = key === "all"
      ? EDITIONS.length
      : EDITIONS.filter((item) => item.category === key).length;
    el.textContent = String(total).padStart(2, "0");
  });
}

/* Generates a crisp torn-paper / ink-bleed edge mask (each card gets its own ridge) */
function createOrganicEdgeMask(seed) {
  const w = 480;
  const h = 1664; // Matches mask-size: 100% 260% for a 3:4 card
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d");
  const img = octx.createImageData(w, h);
  const data = img.data;

  function hash1(i) {
    const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function hash2(ix, iy) {
    const s = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  // Smooth curve between random knots so there are no sharp triangle peaks
  function noise1(x) {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return hash1(i) * (1 - u) + hash1(i + 1) * u - 0.5;
  }

  function noise2(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
  }

  // Broad rolling swells + medium stone bumps + fine paper roughness
  const midY = h * 0.5;
  const edgeY = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    const nx = x / w;
    edgeY[x] =
      midY +
      noise1(nx * 2.8) * 34 +
      noise1(nx * 7.5 + 11.3) * 24 +
      noise1(nx * 19.0 + 27.1) * 14 +
      noise1(nx * 48.0 + 53.7) * 8 +
      noise1(nx * 110.0 + 91.4) * 4;
  }

  for (let x = 0; x < w; x++) {
    const ey = edgeY[x];
    const startNoise = Math.max(0, Math.floor(ey - 22));
    const endNoise = Math.min(h - 1, Math.ceil(ey + 20));

    for (let y = startNoise; y <= endNoise; y++) {
      const dist = y - ey;
      const blot =
        (noise2(x * 0.085, y * 0.085) - 0.5) * 18 +
        (noise2(x * 0.24, y * 0.24) - 0.5) * 9;
      const val = dist + blot;
      // Crisp 1.5px edge (like dried ink / torn plaster, no soft blurry fade)
      const alpha =
        val >= 0.75 ? 255 : val <= -0.75 ? 0 : Math.round(((val + 0.75) / 1.5) * 255);
      if (alpha > 0) {
        data[(y * w + x) * 4 + 3] = alpha;
      }
    }

    for (let y = endNoise + 1; y < h; y++) {
      data[(y * w + x) * 4 + 3] = 255;
    }
  }

  octx.putImageData(img, 0, 0);
  return off.toDataURL("image/jpg");
}

function buildCardInfo(item, isNight) {
  const info = document.createElement("div");
  info.className = isNight ? "edition-info edition-info--night" : "edition-info";

  const textWrap = document.createElement("div");
  const cat = document.createElement("p");
  cat.className = "edition-cat";
  cat.textContent = item.category;
  const title = document.createElement("h3");
  title.className = "edition-name";
  title.textContent = item.name;
  textWrap.append(cat, title);

  const price = document.createElement("span");
  price.className = "edition-price";
  price.textContent = item.price;

  info.append(textWrap, price);
  return info;
}

function renderEditions(filterKey) {
  if (!editionsRail) return;

  const list = filterKey === "all"
    ? EDITIONS
    : EDITIONS.filter((item) => item.category === filterKey);

  editionsRail.innerHTML = "";

  list.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "edition-card";
    card.tabIndex = 0;
    card.style.animationDelay = `${idx * 0.06}s`;

    // Day layer (dark ink + dark frame + 18:00)
    const dayImg = document.createElement("img");
    dayImg.className = "edition-img-day";
    dayImg.src = item.dayImg;
    dayImg.alt = `${item.name} ${item.subtitle} in morning daylight`;

    const dayFrame = document.createElement("div");
    dayFrame.className = "edition-frame";
    dayFrame.setAttribute("aria-hidden", "true");

    const dayHour = document.createElement("span");
    dayHour.className = "edition-hour";
    dayHour.textContent = "18:00";

    const dayInfo = buildCardInfo(item, false);

    // Night layer (evening photo + scrim + ivory frame + ivory text + 22:00)
    const nightWrap = document.createElement("div");
    nightWrap.className = "edition-night-layer";
    nightWrap.setAttribute("aria-hidden", "true");

    const nightImg = document.createElement("img");
    nightImg.className = "edition-img-night";
    nightImg.src = item.nightImg;
    nightImg.alt = "";

    const scrim = document.createElement("div");
    scrim.className = "edition-scrim";

    const nightFrame = document.createElement("div");
    nightFrame.className = "edition-frame edition-frame--night";

    const nightHour = document.createElement("span");
    nightHour.className = "edition-hour edition-hour--night";
    nightHour.textContent = "22:00";

    const nightInfo = buildCardInfo(item, true);

    nightWrap.append(nightImg, scrim, nightFrame, nightHour, nightInfo);

    // Attach a unique organic ink-bleed edge mask to this card
    const maskUrl = createOrganicEdgeMask((idx + 1) * 3.7 + item.name.length);
    nightWrap.style.setProperty("--wipe-mask", `url("${maskUrl}")`);
    nightWrap.classList.add("has-mask");

    card.append(dayImg, dayFrame, dayHour, dayInfo, nightWrap);

    // Desktop: hover wipes to evening, click opens detail page.
    // Mobile/touch: first tap wipes to evening, second tap opens detail page.
    card.addEventListener("click", () => {
      const slug = (item.id || item.name).toLowerCase();
      const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

      if (isTouch && !card.classList.contains("is-evening")) {
        card.classList.add("is-evening");
        return;
      }

      window.location.href = `edition.html?id=${slug}`;
    });
    editionsRail.appendChild(card);

  });
}

if (editionsRail) {
  updateEditionCounts();
  renderEditions("all");

  editionFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      editionFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderEditions(selected);
    });
  });
}

/* =========================================================
   10. ABOUT SECTION — OPPOSITE-DIRECTION KINETIC SCROLL LINES
   ========================================================= */
const aboutSection = document.getElementById("about");
const kineticTop = document.getElementById("kineticTop");
const kineticBottom = document.getElementById("kineticBottom");

function updateKineticAbout() {
  if (!aboutSection || !kineticTop || !kineticBottom) return;

  const rect = aboutSection.getBoundingClientRect();
  const viewH = window.innerHeight;

  // Goes smoothly from -1 (below screen) to 0 (centered) to +1 (above screen)
  const rawProgress = (rect.top + rect.height * 0.3 - viewH / 2) / viewH;
  const shift = clamp(rawProgress, -1, 1);

  // Top line glides left-to-right; bottom line glides right-to-left
  kineticTop.style.transform = `translate3d(${(shift * -110).toFixed(1)}px, 0, 0)`;
  kineticBottom.style.transform = `translate3d(${(shift * 110).toFixed(1)}px, 0, 0)`;
}

window.addEventListener("scroll", updateKineticAbout, { passive: true });
window.addEventListener("resize", updateKineticAbout);
updateKineticAbout();

/* =========================================================
   11. PROJECTS — CAPEZZONE-STYLE PINNED SCROLL ZOOM
   ========================================================= */
const projectSlots = Array.from(document.querySelectorAll(".project-slot"));

function updateProjectParallax() {
  if (!projectSlots.length) return;
  const viewH = window.innerHeight;

  projectSlots.forEach((slot) => {
    const img = slot.querySelector(".project-card img");
    if (!img) return;

    const rect = slot.getBoundingClientRect();
    const total = slot.offsetHeight - viewH || viewH;
    // 0 when card hits the top edge -> 1 right as the next card begins covering it
    const progress = clamp(-rect.top / total, 0, 1);
    const scale = 1 + progress * 0.06;

    img.style.transform = `scale(${scale.toFixed(4)})`;
  });
}

window.addEventListener("scroll", updateProjectParallax, { passive: true });
window.addEventListener("resize", updateProjectParallax);
updateProjectParallax();

// Auto-scroll to Inquiry form & pre-fill message when coming from edition.html
window.addEventListener("load", () => {
  const params = new URLSearchParams(window.location.search);
  const piece = params.get("piece");
  if (!piece) return;

  const finish = params.get("finish") || "";
  const size = params.get("size") || "";

  const inquireSection = document.getElementById("inquire");
  if (inquireSection) {
    setTimeout(() => {
      inquireSection.scrollIntoView({ behavior: "smooth" });
    }, 150);
  }

  const msgBox = document.querySelector("#inquire textarea");
  if (msgBox) {
    msgBox.value = `Hello Studio Vana,\n\nI would like to commission the ${piece} (${finish}, ${size}). Please share availability and next steps.`;
  }
});

const inquireForm = document.getElementById("inquireForm");
const inquireStatus = document.getElementById("inquireStatus");

if (inquireForm) {
  inquireForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName").value.trim();
    inquireStatus.textContent = `Thank you, ${name}. Your inquiry has been received — we will be in touch within two business days.`;
    inquireForm.reset();
  });
}

// Live Bengaluru / IST studio clock
const studioClock = document.getElementById("studioClock");
function updateStudioClock() {
  if (!studioClock) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  studioClock.textContent = `BLR IST ${timeStr}`;
}
updateStudioClock();
setInterval(updateStudioClock, 30000);

// Smooth scroll to top
const scrollTopBtn = document.getElementById("scrollTopBtn");
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Newsletter confirmation
const vfNewsForm = document.getElementById("vfNewsForm");
const vfNewsStatus = document.getElementById("vfNewsStatus");
if (vfNewsForm) {
  vfNewsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    vfNewsStatus.textContent = "Subscribed — thank you for reading.";
    vfNewsForm.reset();
  });
}

// Transparent header: flip text color over light sections only
const mainHeader = document.querySelector("header, .site-header, .navbar");

function updateHeaderContrast() {
  if (!mainHeader) return;

  const triggerY = 36;
  let overLight = false;

  // 1. Light sections (removed #projects / #work so dark cards stay ivory)
  const lightSections = document.querySelectorAll(
    "#about, #inquire, .about-section, .inquire-section, .projects-header, .projects-intro, [data-theme='light']"
  );

  lightSections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= triggerY && rect.bottom >= triggerY) {
      overLight = true;
    }
  });

  // 2. Always keep ivory over dark full-bleed project cards
  const darkCards = document.querySelectorAll(
    ".project-card, .project-slide, .project-panel, [data-theme='dark']"
  );

  darkCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top <= triggerY && rect.bottom >= triggerY) {
      overLight = false;
    }
  });

  mainHeader.classList.toggle("nav-dark", overLight);
}

window.addEventListener("scroll", updateHeaderContrast, { passive: true });
window.addEventListener("resize", updateHeaderContrast);
window.addEventListener("load", updateHeaderContrast);
updateHeaderContrast();

