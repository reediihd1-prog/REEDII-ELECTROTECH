const form = document.getElementById("contactForm");
const statusBox = document.getElementById("status");
const sendBtn = document.getElementById("sendBtn");

document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusBox.textContent = "";
  statusBox.className = "status";
  sendBtn.disabled = true;
  sendBtn.textContent = "Ergaa ergaa jira...";

  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || "Ergaan hin ergamne.");
    statusBox.textContent = result.message;
    statusBox.classList.add("success");
    form.reset();
  } catch (error) {
    statusBox.textContent = error.message || "Network error. Irra deebi'i.";
    statusBox.classList.add("error");
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = 'Ergaa Telegram irratti ergi <span>➜</span>';
  }
});

document.getElementById("shareBtn").addEventListener("click", async () => {
  const shareData = { title: "Reedii ElectroTech", text: "Reedii ElectroTech - Tajaajila suphaa elektirooniksii.", url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(location.href);
      alert("Website link copy ta'eera.");
    } else {
      prompt("Website link kana copy godhi:", location.href);
    }
  } catch (e) {
    if (e.name !== "AbortError") alert("Share gochuun hin danda'amne.");
  }
});