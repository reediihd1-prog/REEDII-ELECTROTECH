// Reedii ElectroTech: Telegram-inspired interface
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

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

const tabs = document.querySelectorAll(".tab");
const serviceItems = [...document.querySelectorAll(".service-item")];
let activeFilter = "all";

function filterServices() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  let visible = 0;
  serviceItems.forEach((item) => {
    const matchesCategory = activeFilter === "all" || item.dataset.type === activeFilter;
    const matchesSearch = (item.dataset.search || "").includes(query) ||
      item.textContent.toLowerCase().includes(query);
    const show = matchesCategory && matchesSearch;
    item.hidden = !show;
    if (show) visible++;
  });
  if (emptyState) emptyState.hidden = visible !== 0;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter || "all";
    filterServices();
  });
});

searchInput?.addEventListener("input", filterServices);

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
  });
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
