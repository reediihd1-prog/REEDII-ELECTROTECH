require("dotenv").config();
const express = require("express");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const messageLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { ok: false, error: "Mee booda irra deebi'i. Try again later." }
});

app.post("/api/message", messageLimiter, async (req, res) => {
  const { name, phone, type, message, language } = req.body || {};

  if (!name || !phone || !type || !message) {
    return res.status(400).json({ ok: false, error: "Maqaa, bilbila, tajaajila fi ergaa guuti." });
  }

  const clean = value => String(value).trim().slice(0, 1200);
  const safeName = clean(name);
  const safePhone = clean(phone);
  const safeType = clean(type);
  const safeMessage = clean(message);
  const safeLanguage = clean(language || "Afaan Oromoo");

  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    return res.status(503).json({ ok: false, error: "Telegram hin qindaa'in. Admin .env ilaali." });
  }

  const text =
    "📩 REEDII ELECTROTECH - CUSTOMER MESSAGE\\n\\n" +
    "👤 Maqaa: " + safeName + "\\n" +
    "📞 Bilbila: " + safePhone + "\\n" +
    "🛠 Tajaajila: " + safeType + "\\n" +
    "🌐 Afaan: " + safeLanguage + "\\n\\n" +
    "💬 Ergaa / Yaada:\\n" + safeMessage;

  try {
    const response = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text,
        disable_web_page_preview: true
      })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) {
      console.error("Telegram API error:", result);
      return res.status(502).json({ ok: false, error: "Ergaan Telegram irratti hin ergamne. Admin bot fi Chat ID haa mirkaneessu." });
    }
    return res.json({ ok: true, message: "Ergaan kee milkaa'inaan ergame. Galatoomi!" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, error: "Rakkoo network. Irra deebi'i." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`Reedii ElectroTech running on port ${PORT}`));