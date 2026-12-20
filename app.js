const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

let currentLanguage = "om";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  if (languageToggle) {
    languageToggle.textContent = language === "om" ? "EN" : "OR";
    languageToggle.setAttribute("aria-label", language === "om" ? "Switch to English" : "Gara Afaan Oromoo jijjiiri");
  }
}

languageToggle?.addEventListener("click", () => {
  setLanguage(currentLanguage === "om" ? "en" : "om");
});

menuToggle?.addEventListener("click", () => {
  if (!mobileNav) return;
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Open menu");
    }
  });
});

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
