const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

let currentLanguage = "om";

languageToggle?.addEventListener("click", () => {
  currentLanguage = currentLanguage === "om" ? "en" : "om";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-om][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageToggle.textContent = currentLanguage === "om" ? "EN" : "OR";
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
