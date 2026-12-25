// Reedii ElectroTech: original site interactions + repair tools + Telegram repair requests
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
let currentLanguage = "om";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.body.classList.toggle("english", language === "en");
  if (languageToggle) languageToggle.textContent = language === "om" ? "EN" : "OR";
}
languageToggle?.addEventListener("click", () => setLanguage(currentLanguage === "om" ? "en" : "om"));
menuToggle?.addEventListener("click", () => {
  const isOpen = mobileNav?.classList.toggle("open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
mobileNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}));
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Searchable electronics repair equipment catalogue (100 items)
const tools = const tools = [
["Soldering Iron","Board repair","board","🔥"],["Hot Air Rework Station","Board repair","board","♨️"],["Digital Multimeter","Board repair","board","📟"],["DC Power Supply","Board repair","board","🔌"],["Oscilloscope","Board repair","board","〰️"],["Microscope","Board repair","board","🔬"],["PCB Holder","Board repair","board","🧰"],["Solder Wire","Board repair","board","🧵"],["Flux Paste","Board repair","board","🧪"],["Desoldering Pump","Board repair","board","🛠️"],["Soldering Mat","Board repair","board","🟦"],["Tweezers","Board repair","board","✂️"],["Precision Screwdriver Set","Mobile","mobile","🪛"],["Phone Opening Tools","Mobile","mobile","📱"],["LCD Separator Machine","Mobile","mobile","🖥️"],["LCD Vacuum Laminator","Mobile","mobile","⚙️"],["Screen Removal Wire","Mobile","mobile","🧵"],["Phone Heating Pad","Mobile","mobile","♨️"],["Battery Tester","Battery","battery","🔋"],["USB Ammeter","Mobile","mobile","📏"],["Charging Tester","Mobile","mobile","🔌"],["Suction Cup","Mobile","mobile","⭕"],["SIM Tray Tool","Mobile","mobile","📌"],["ESD Wrist Strap","Board repair","board","⚡"],["Laptop Repair Kit","Computer","computer","💻"],["BIOS Programmer","Computer","computer","💾"],["CH341A Programmer","Computer","computer","🔧"],["SSD Enclosure","Computer","computer","📦"],["RAM Tester","Computer","computer","🧠"],["USB Boot Drive","Computer","computer","💿"],["Thermal Paste","Computer","computer","🧴"],["Network Cable Tester","Computer","computer","🌐"],["LAN Crimping Tool","Computer","computer","🔩"],["Solar Multimeter","Solar","solar","☀️"],["MC4 Crimping Tool","Solar","solar","🔧"],["MC4 Connector","Solar","solar","🔗"],["Solar Cable","Solar","solar","➰"],["Clamp Meter","Solar","solar","📟"],["Charge Controller Tester","Solar","solar","⚡"],["Insulation Tester","Electrical","electrical","🛡️"],["Wire Stripper","Electrical","electrical","✂️"],["Cable Cutter","Electrical","electrical","🗜️"],["Crimping Tool","Electrical","electrical","🔧"],["Combination Pliers","Electrical","electrical","🛠️"],["Voltage Tester","Electrical","electrical","⚡"],["Insulation Tape","Electrical","electrical","🧻"],["Heat Shrink Tube","Electrical","electrical","➰"],["Battery Analyzer","Battery","battery","🔋"],["Battery Charger","Battery","battery","🔌"],["Battery Spot Welder","Battery","battery","⚙️"],["Battery Capacity Tester","Battery","battery","📊"],["DC Electronic Load","Battery","battery","🔋"],["USB Charger Tester","Battery","battery","📱"],["Power Bank Tester","Battery","battery","🔌"],["Screwdriver Set","Electrical","electrical","🪛"],["Digital Caliper","Board repair","board","📐"],["Precision Knife","Mobile","mobile","🔪"],["Cleaning Brush Set","Board repair","board","🖌️"],["IPA Cleaning Liquid","Board repair","board","🧴"],["Solder Wick","Board repair","board","🧵"],["Helping Hands Holder","Board repair","board","👐"],["Bench Magnifier","Board repair","board","🔎"],["Hot Glue Gun","Electrical","electrical","🔫"],["Glue Sticks","Electrical","electrical","🧪"],["Heat Gun","Electrical","electrical","♨️"],["Digital Thermometer","Board repair","board","🌡️"],["AC Clamp Meter","Electrical","electrical","📟"],["Earth Tester","Electrical","electrical","🌍"],["Cable Locator","Electrical","electrical","📡"],["RJ45 Connector Kit","Computer","computer","🌐"],["Fiber Optic Tool Kit","Computer","computer","💡"],["Router","Computer","computer","📶"],["Wi-Fi Analyzer","Computer","computer","📡"],["USB Hub","Computer","computer","🔗"],["External HDD Dock","Computer","computer","💽"],["M.2 NVMe Enclosure","Computer","computer","📦"],["Laptop DC Jack Kit","Computer","computer","🔌"],["Laptop Keyboard Tester","Computer","computer","⌨️"],["Screen Cleaning Kit","Computer","computer","🧽"],["ESD Safe Gloves","Board repair","board","🧤"],["Anti-static Bag","Board repair","board","🛍️"],["Component Storage Box","Board repair","board","🗃️"],["IC Extractor","Board repair","board","🧰"],["BGA Reballing Stencil","Board repair","board","▦"],["BGA Reballing Balls","Board repair","board","⚪"],["Preheater Plate","Board repair","board","♨️"],["USB Power Meter","Mobile","mobile","🔋"],["Phone Battery Activation Board","Mobile","mobile","🔋"],["Phone Test Cable","Mobile","mobile","🔗"],["SIM Card Reader","Mobile","mobile","💳"],["Micro USB / USB-C Test Board","Mobile","mobile","🔌"],["Solar Panel Tester","Solar","solar","☀️"],["Solar Irradiance Meter","Solar","solar","🌤️"],["MC4 Spanner","Solar","solar","🔧"],["Battery Hydrometer","Battery","battery","🧪"],["Battery Load Tester","Battery","battery","📊"],["Fuse Puller","Electrical","electrical","🧰"],["Wire Ferrule Kit","Electrical","electrical","🔗"],["Cable Lug Crimper","Electrical","electrical","🗜️"],["Insulated Screwdriver Set","Electrical","electrical","🪛"],["Electrical Safety Gloves","Electrical","electrical","🧤"]
];;
const grid = document.getElementById("toolGrid");
const search = document.getElementById("toolSearch");
const filter = document.getElementById("categoryFilter");
function renderTools() {
  if (!grid || !search || !filter) return;
  const q = search.value.trim().toLowerCase(), category = filter.value;
  const found = tools.filter(t => (category === "all" || t[2] === category) &&
    (t[0].toLowerCase().includes(q) || t[1].toLowerCase().includes(q)));
  grid.innerHTML = found.map(t => `<article class="tool-card"><span class="tool-icon">${t[3]}</span><span><b>${t[0]}</b><small>${t[1]}</small></span></article>`).join("");
  if (!found.length) grid.innerHTML = '<p class="tool-note">Meeshaan hin argamne / No tools found.</p>';
}
search?.addEventListener("input", renderTools);
filter?.addEventListener("change", renderTools);
renderTools();

// Repair request opens Telegram with the details filled into a prepared message.
document.getElementById("bookingForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Repair request - Reedii ElectroTech\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nDevice: ${data.get("device")}\nIssue: ${data.get("issue")}`;
  const telegramUrl = "https://t.me/Reediihd?text=" + encodeURIComponent(message);
  window.open(telegramUrl, "_blank", "noopener,noreferrer");
});
