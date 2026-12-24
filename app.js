const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

let currentLanguage = "om";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  if (languageToggle) languageToggle.textContent = language === "om" ? "EN" : "OR";
}

languageToggle?.addEventListener("click", () => {
  setLanguage(currentLanguage === "om" ? "en" : "om");
});

menuToggle?.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
