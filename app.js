// Reedii ElectroTech starter website.
// 1) Create a Firebase project at https://console.firebase.google.com
// 2) Add a Web App and paste its config below.
// 3) Enable Authentication (Email/Password), Firestore and Storage as needed.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE_YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
const configured = !Object.values(firebaseConfig).some(v => String(v).includes("PASTE_") || String(v).includes("YOUR_"));
let auth = null, db = null, currentUser = null, mode = "login";
if (configured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app); db = getFirestore(app);
  onAuthStateChanged(auth, user => { currentUser = user; document.getElementById("accountBtn").textContent = user ? "Account" : "Login"; });
} else {
  console.info("Firebase not configured yet. Website UI works; connect Firebase to enable cloud accounts and database.");
}

const $ = id => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
$("menuToggle").addEventListener("click", () => $("nav").classList.toggle("open"));
$("nav").querySelectorAll("a").forEach(a => a.addEventListener("click", () => $("nav").classList.remove("open")));
$("themeBtn").addEventListener("click", () => document.body.classList.toggle("light"));
$("accountBtn").addEventListener("click", () => {
  if (currentUser) {
    if (confirm(`Logged in as ${currentUser.email}. Sign out?`)) signOut(auth);
  } else $("accountDialog").showModal();
});
$("loginTab").onclick = () => setMode("login");
$("signupTab").onclick = () => setMode("signup");
function setMode(next) {
  mode = next; $("loginTab").classList.toggle("active", mode === "login"); $("signupTab").classList.toggle("active", mode === "signup");
  $("authForm").querySelector("button").textContent = mode === "login" ? "Login" : "Create account";
}
$("authForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (!configured) { $("authStatus").textContent = "Dura Firebase config app.js keessatti guutuu qabda."; return; }
  try {
    const email = $("authEmail").value, password = $("authPassword").value;
    if (mode === "signup") await createUserWithEmailAndPassword(auth, email, password);
    else await signInWithEmailAndPassword(auth, email, password);
    $("authStatus").textContent = "Milkaa'e."; $("accountDialog").close();
  } catch (err) { $("authStatus").textContent = readableError(err); }
});
function readableError(err) { return err?.message?.replace("Firebase: ", "") || "Dogoggorri uumame."; }

$("bookingForm").addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget).entries());
  const message = `Nagaa Reedii ElectroTech, maqaan koo ${data.name}. Bilbila: ${data.phone}. Meeshaa: ${data.device}. Rakkoo: ${data.details}`;
  if (configured) {
    try { await addDoc(collection(db, "repairRequests"), {...data, status:"new", createdAt:serverTimestamp()}); $("bookingStatus").textContent = "Ajajni kee galmaa'eera."; }
    catch (err) { $("bookingStatus").textContent = "Database irratti rakkoo uumame. WhatsApp fayyadami."; }
  }
  window.open(`https://wa.me/251940079701?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  e.currentTarget.reset();
});

let products = [];
async function loadProducts() {
  if (!configured) { renderProducts([]); return; }
  try {
    const snap = await getDocs(query(collection(db, "products"), orderBy("createdAt", "desc")));
    products = snap.docs.map(d => ({id:d.id,...d.data()})); renderProducts(products);
  } catch (e) { renderProducts([]); }
}
function renderProducts(items) {
  const grid = $("productGrid");
  if (!items.length) { grid.innerHTML = '<div class="empty">Meeshaaleen ammaaf hin jirani. Admin yoo taate Firestore collection "products" keessatti dabaluu dandeessa.</div>'; return; }
  grid.innerHTML = items.map(p => `<article class="product-card"><div class="service-icon">📦</div><small>${escapeHtml(p.category || "Product")}</small><h3>${escapeHtml(p.name || "Meeshaa")}</h3><p>${escapeHtml(p.description || "")}</p><b>${escapeHtml(p.price || "Gatii gaafadhu")}</b><p><a class="primary small" target="_blank" rel="noopener" href="https://wa.me/251940079701?text=${encodeURIComponent("Meeshaa kana barbaada: "+(p.name||""))}">Ajajii WhatsApp</a></p></article>`).join("");
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
$("productSearch").addEventListener("input", filterProducts);
$("categoryFilter").addEventListener("change", filterProducts);
function filterProducts() {
  const term = $("productSearch").value.toLowerCase(), category = $("categoryFilter").value;
  renderProducts(products.filter(p => (!category || p.category === category) && `${p.name||""} ${p.description||""}`.toLowerCase().includes(term)));
}
loadProducts();

// Simple language toggle for primary navigation and hero labels.
let english = false;
$("langBtn").addEventListener("click", () => {
  english = !english; $("langBtn").textContent = english ? "OM" : "EN";
  const labels = english
    ? {home:"Home",services:"Services",shop:"Products",booking:"Repair Booking",contact:"Contact"}
    : {home:"Mana",services:"Tajaajila",shop:"Meeshaalee",booking:"Ajaja Suphaa",contact:"Nu qunnami"};
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = labels[el.dataset.i18n]);
});
