let english = false;

function toggleLang() {
  english = !english;
  document.body.classList.toggle('english', english);
  document.documentElement.lang = english ? 'en' : 'om';
  document.getElementById('langBtn').textContent = english ? 'OR' : 'EN';
  updateSearchStatus();
  if (typeof runBrandSearch === "function") runBrandSearch();
}

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navlinks');
menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  menuBtn.textContent = isOpen ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Open menu');
  menuBtn.textContent = '☰';
}));

const searchInput = document.getElementById('serviceSearch');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearSearch');
const searchStatus = document.getElementById('searchStatus');
const serviceCards = [...document.querySelectorAll('#serviceGrid .card')];

function cardTitle(card) {
  const title = card.querySelector('h3');
  if (!title) return 'service';
  const activeTitle = title.querySelector(english ? '[data-en]' : '[data-om]');
  return (activeTitle || title).textContent.trim();
}

// Give every service its own ready-to-send WhatsApp enquiry button.
serviceCards.forEach(card => {
  const link = document.createElement('a');
  link.className = 'card-message';
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', 'Ask about this service on WhatsApp');
  const initialMessage = `Hello Reedii ElectroTech, I need information about: ${cardTitle(card)}.`;
  link.href = `https://wa.me/251950448040?text=${encodeURIComponent(initialMessage)}`;
  link.innerHTML = '✉ <span data-om>Tajaajila kana gaafadhu</span><span data-en>Ask about this service</span>';
  link.addEventListener('click', () => {
    const message = `Hello Reedii ElectroTech, I need information about: ${cardTitle(card)}.`;
    link.href = `https://wa.me/251950448040?text=${encodeURIComponent(message)}`;
  });
  card.appendChild(link);
});

function runServiceSearch() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visible = 0;
  serviceCards.forEach(card => {
    const matches = !query || card.textContent.toLocaleLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  clearBtn.hidden = !query;
  updateSearchStatus(visible, query);
}

function updateSearchStatus(visible = serviceCards.filter(card => !card.hidden).length, query = searchInput.value.trim()) {
  if (!searchStatus) return;
  if (!query) {
    searchStatus.textContent = english ? `${serviceCards.length} services available` : `Tajaajiloonni ${serviceCards.length} jiru`;
  } else if (visible === 0) {
    searchStatus.textContent = english ? 'No matching service found. Try another word.' : 'Tajaajilli barbaaddan hin argamne. Jecha biraa yaalaa.';
  } else {
    searchStatus.textContent = english ? `${visible} matching service(s) found` : `Tajaajiloonni ${visible} argaman`;
  }
}

searchInput.addEventListener('input', runServiceSearch);
searchBtn.addEventListener('click', runServiceSearch);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') runServiceSearch();
});
clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  runServiceSearch();
  searchInput.focus();
});

document.getElementById('year').textContent = new Date().getFullYear();
runServiceSearch();


// Brand search and WhatsApp enquiry buttons
const brandSearch = document.getElementById('brandSearch');
const brandClear = document.getElementById('brandClear');
const brandStatus = document.getElementById('brandStatus');
const brandTiles = [...document.querySelectorAll('.brand-tile')];
function runBrandSearch(){
  const q = brandSearch.value.trim().toLowerCase();
  let count = 0;
  brandTiles.forEach(tile => { const match = !q || tile.dataset.brand.toLowerCase().includes(q); tile.hidden = !match; if(match) count++; });
  brandClear.hidden = !q;
  brandStatus.textContent = q ? (english ? `${count} brand(s) found` : `Brandii ${count} argaman`) : (english ? `${brandTiles.length} brands available` : `Brandii ${brandTiles.length} jiru`);
}
brandSearch.addEventListener('input', runBrandSearch);
brandClear.addEventListener('click', () => { brandSearch.value=''; runBrandSearch(); brandSearch.focus(); });
brandTiles.forEach(tile => tile.addEventListener('click', () => {
  const brand = tile.dataset.brand;
  const message = english ? `Hello Reedii ElectroTech, I am asking about ${brand} devices and services. Please share availability and prices.` : `Akkam Reedii ElectroTech, waa'ee meeshaa ${brand} fi tajaajila isaa gaafachuu barbaada. Gatii fi odeeffannoo naaf ergaa.`;
  window.open(`https://wa.me/251950448040?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
}));

// Contact form prepares a WhatsApp message; it does not store form data.
document.getElementById('messageForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const messageText = document.getElementById('customerMessage').value.trim();
  if (!name || !messageText) return;
  const message = `Hello Reedii ElectroTech,\nName: ${name}\nPhone: ${phone || 'Not provided'}\nMessage: ${messageText}`;
  window.open(`https://wa.me/251950448040?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
runBrandSearch();
