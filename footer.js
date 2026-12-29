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

// Subpage transparent header contrast (works for both edition.html & project.html)
const subHeader = document.querySelector("header, .ed-header, .proj-header, .site-header");

function updateSubHeaderContrast() {
  if (!subHeader) return;

  const triggerY = 36;

  // Flip to ivory over dark sections (for edition.html)
  const darkSections = document.querySelectorAll(
    ".ed-anatomy, .anatomy-section, #footer, .vana-footer, [data-theme='dark']"
  );
  let overDark = false;
  darkSections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= triggerY && rect.bottom >= triggerY) overDark = true;
  });

  // Flip to dark espresso over light sections (for project.html)
  const lightSections = document.querySelectorAll("[data-theme='light']");
  let overLight = false;
  lightSections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= triggerY && rect.bottom >= triggerY) overLight = true;
  });

  subHeader.classList.toggle("nav-light", overDark);
  subHeader.classList.toggle("nav-dark", overLight && !overDark);
}

window.addEventListener("scroll", updateSubHeaderContrast, { passive: true });
window.addEventListener("resize", updateSubHeaderContrast);
window.addEventListener("load", updateSubHeaderContrast);
updateSubHeaderContrast();